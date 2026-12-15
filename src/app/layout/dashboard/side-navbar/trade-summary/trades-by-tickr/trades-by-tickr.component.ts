import { Component, OnInit } from '@angular/core';
import { pastTradesData } from '../../trade-journal/trade-journal.constants';

@Component({
  selector: 'app-trades-by-tickr',
  templateUrl: './trades-by-tickr.component.html',
  styleUrls: ['./trades-by-tickr.component.css']
})
export class TradesByTickrComponent implements OnInit {
trades= pastTradesData
  constructor() { }
  groupedTrades: any[] = [];

  ngOnInit(): void {
    this.calculateProfitOrLossForTrades();
    this.groupedTrades = this.groupByTicker(this.trades);
    console.log(this.groupedTrades)
  }

  // ✅ Step 1: Calculate profit/loss per trade
  calculateProfitOrLossForTrades(): void {
    this.trades.forEach(trade => {
      const profitOrLoss = (trade.soldPrice - trade.purchasePrice) * trade.quanity - trade.commission;
      trade['profitOrLoss'] = profitOrLoss;
    });
  }

  // ✅ Step 2: Group by ticker and sum profitOrLoss
  groupByTicker(trades: any[]): any[] {
    const map = new Map<string, { count: number; totalPnL: number }>();

    for (const t of trades) {
      const pnl = t.profitOrLoss ?? 0;
      const existing = map.get(t.ticker);
      if (existing) {
        existing.count++;
        existing.totalPnL += pnl;
      } else {
        map.set(t.ticker, { count: 1, totalPnL: pnl });
      }
    }

    return Array.from(map, ([ticker, data]) => ({
      ticker,
      count: data.count,
      totalPnL: data.totalPnL
    })).sort((a, b) => b.count - a.count); // sort descending by count
  }

}
