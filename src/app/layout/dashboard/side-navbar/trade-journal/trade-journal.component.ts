import { AfterViewInit, ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { normalizeTradeDate, pastTradesData } from './trade-journal.constants';


@Component({
  selector: 'app-trade-journal',
  templateUrl: './trade-journal.component.html',
  styleUrls: ['./trade-journal.component.css']
})
export class TradeJournalComponent implements OnInit, AfterViewInit {
  @ViewChild(MatSort) sort!: MatSort;
  dataSource1 = new MatTableDataSource<any>([]);
  displayedColumns1: string[] = [
    'companyName', 
    'quanity',
    'purchasePrice', 
    'soldPrice', 
    'gainOrloss', 
    // 'gainOrloss%', 
    'holdingPeriod', 
  // 'currency', 
    'boughtDate', 
    'soldDate',
    
  ];
  gainOrLoss: number | string = 0;
  today = new Date()
  amount = 12.3;
  percenageNum = 5;
  riskAmount = 200;
  stopLoss = 9;
  currentPrice = 10;
  targetPrice = 11;
  investAmount = 5000;
  csp = 12.3;
  allTrades: any[] = [];
  filterPanelOpen = false;
  filters = {
    ticker: '',
    currency: '',
    pnl: 'all',
    holdingPeriodMin: null as number | null,
    holdingPeriodMax: null as number | null,
    boughtDateFrom: '',
    boughtDateTo: '',
    soldDateFrom: '',
    soldDateTo: ''
  };

  constructor(private cdRef: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.allTrades = this.addPnlAmount(pastTradesData);
    this.dataSource1.data = this.allTrades.slice();
  }

  ngAfterViewInit(): void {
    this.configureSorting();
  }

  configureSorting(): void {
    this.dataSource1.sort = this.sort;
    this.dataSource1.sortingDataAccessor = (trade: any, property: string): string | number => {
      if (property === 'gainOrloss') {
        return Number(trade.pnlAmount || 0);
      }
      if (property === 'quanity') {
        return Number(trade.quanity || 0);
      }
      if (property === 'purchasePrice' || property === 'soldPrice' || property === 'holdingPeriod') {
        return Number(trade[property] || 0);
      }
      if (property === 'boughtDate' || property === 'soldDate') {
        return normalizeTradeDate(trade[property] || '');
      }
      const value = trade[property];
      return typeof value === 'string' ? value.toLowerCase() : value;
    };
  }

  addPnlAmount(d: any[]): any[] {
    return d = d.map((s) => {
      return {
        ...s,
        totalAmount: Number(s.quanity * s.purchasePrice),
        pnlAmount: Number(s.soldPrice * s.quanity - s.purchasePrice * s.quanity) - 20,
        pnlPercenatge: this.calPnlPercentage(s)
      }
    })
  }

  calPnlPercentage(s: any): string {
    const profitOrLoss = s.soldPrice - s.purchasePrice;
    let result: string;
    if (profitOrLoss > 0) {
      const profitPercentage = (profitOrLoss / s.purchasePrice) * 100;
      result = `(+ ${profitPercentage.toFixed(2)}%)`;
    } else if (profitOrLoss < 0) {
      const lossPercentage = (Math.abs(profitOrLoss) / s.purchasePrice) * 100;
      result = `(- ${lossPercentage.toFixed(2)}%)`;
    } else {
      result = 'No profit or loss.';
    }
    return result;
  }

  calculateTotalPnl(country: string): number {
    if (country === "USD") {
      return this.dataSource1.data.filter(x => x.currency === "USD").reduce((accum, curr) => { return accum + parseFloat(curr.pnlAmount) }, 0);
    }
    if (country === "CAD") {
      return this.dataSource1.data.filter(x => x.currency === "CAD").reduce((accum, curr) => { return accum + parseFloat(curr.pnlAmount) }, 0);
    }
    return 0;
  }

  calculate(val: number, atPercent: number): number {
    let x: number | undefined;
    if (val > 0) { x = (val * atPercent) / 100; }
    return x || 0;
  }

  grandTotal(val: number, atPercent: number, type: string): number {
    if (type == 'add') {
      return val + this.calculate(val, atPercent);
    } else {
      return val - this.calculate(val, atPercent);
    }
  };

  calculateStockQty(risk: number, cp: number, sl: number): number {
    const stoploss = cp - sl;
    if (stoploss <= 0) {
      return 0;
    }
    return risk / stoploss;
  }

  getData() {
  }

  formatTradeDate(value: string): string {
    return normalizeTradeDate(value);
  }

  applyFilters(): void {
    const ticker = this.filters.ticker.trim().toLowerCase();

    this.dataSource1.data = this.allTrades.filter(trade => {
      const tickerMatches = !ticker ||
        (trade.ticker && trade.ticker.toLowerCase().includes(ticker)) ||
        (trade.companyName && trade.companyName.toLowerCase().includes(ticker));
      const currencyMatches = !this.filters.currency || trade.currency === this.filters.currency;

      const holdingPeriod = Number(trade.holdingPeriod || 0);
      const minMatches = this.filters.holdingPeriodMin === null ||
        holdingPeriod >= Number(this.filters.holdingPeriodMin);
      const maxMatches = this.filters.holdingPeriodMax === null ||
        holdingPeriod <= Number(this.filters.holdingPeriodMax);

      const boughtDate = normalizeTradeDate(trade.boughtDate);
      const soldDate = normalizeTradeDate(trade.soldDate);
      const boughtFromMatches = !this.filters.boughtDateFrom ||
        (!!boughtDate && boughtDate >= this.filters.boughtDateFrom);
      const boughtToMatches = !this.filters.boughtDateTo ||
        (!!boughtDate && boughtDate <= this.filters.boughtDateTo);
      const soldFromMatches = !this.filters.soldDateFrom ||
        (!!soldDate && soldDate >= this.filters.soldDateFrom);
      const soldToMatches = !this.filters.soldDateTo ||
        (!!soldDate && soldDate <= this.filters.soldDateTo);

      const pnlMatches = this.filters.pnl === 'all' ||
        (this.filters.pnl === 'profitable' && trade.pnlAmount > 0) ||
        (this.filters.pnl === 'losing' && trade.pnlAmount < 0) ||
        (this.filters.pnl === 'breakeven' && trade.pnlAmount === 0);

      return tickerMatches && currencyMatches && minMatches && maxMatches &&
        boughtFromMatches && boughtToMatches && soldFromMatches && soldToMatches && pnlMatches;
    });
  }

  resetFilters(): void {
    this.filters = {
      ticker: '',
      currency: '',
      pnl: 'all',
      holdingPeriodMin: null,
      holdingPeriodMax: null,
      boughtDateFrom: '',
      boughtDateTo: '',
      soldDateFrom: '',
      soldDateTo: ''
    };
    this.dataSource1.data = this.allTrades.slice();
  }

  getActiveFilterCount(): number {
    return [
      this.filters.ticker,
      this.filters.currency,
      this.filters.pnl,
      this.filters.holdingPeriodMin,
      this.filters.holdingPeriodMax,
      this.filters.boughtDateFrom,
      this.filters.boughtDateTo,
      this.filters.soldDateFrom,
      this.filters.soldDateTo
    ].filter(value => value !== '' && value !== null && value !== 'all').length;
  }

  getWinningTradesCount(): number {
    return this.dataSource1.data.filter(trade => Number(trade.pnlAmount) > 0).length;
  }

  getLosingTradesCount(): number {
    return this.dataSource1.data.filter(trade => Number(trade.pnlAmount) < 0).length;
  }

  getBreakevenTradesCount(): number {
    return this.dataSource1.data.filter(trade => Number(trade.pnlAmount) === 0).length;
  }

  getWinRate(): number {
    const trades = this.dataSource1.data.length;
    if (!trades) {
      return 0;
    }
    return (this.getWinningTradesCount() / trades) * 100;
  }

  getAveragePnl(): number {
    if (!this.dataSource1.data.length) {
      return 0;
    }
    const total = this.dataSource1.data.reduce((sum, trade) => sum + Number(trade.pnlAmount || 0), 0);
    return total / this.dataSource1.data.length;
  }

  exportToExcel(): void {
    if (!this.dataSource1.data.length) {
      return;
    }

    const headers = [
      'Trade ID', 'Company', 'Ticker', 'Quantity', 'Currency', 'Purchase Price',
      'Sold Price', 'Profit/Loss', 'Profit/Loss %', 'Holding Period',
      'Bought Date', 'Sold Date', 'Comments'
    ];

    const rows = this.dataSource1.data.map(trade => [
      trade.tradeId,
      trade.companyName,
      trade.ticker,
      trade.quanity,
      trade.currency,
      trade.purchasePrice,
      trade.soldPrice,
      Number(trade.pnlAmount || 0).toFixed(2),
      trade.pnlPercenatge,
      trade.holdingPeriod,
      normalizeTradeDate(trade.boughtDate || ''),
      normalizeTradeDate(trade.soldDate || ''),
      trade.comments || ''
    ]);

    const csvEscape = (value: any): string => {
      const text = value === null || value === undefined ? '' : String(value);
      return '"' + text.replace(/"/g, '""') + '"';
    };

    const csvContent = [headers, ...rows]
      .map(row => row.map(csvEscape).join(','))
      .join('\r\n');

    const blob = new Blob(['\ufeff' + csvContent], {
      type: 'text/csv;charset=utf-8;'
    });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `trade-history-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  }
}
