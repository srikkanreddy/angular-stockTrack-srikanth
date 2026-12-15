import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { currentHoldings, normalizeTradeDate } from '../trade-journal/trade-journal.constants';
import { StockQuoteService } from '../../../../core/services/stock-quote.service';
import { finalize, first, take } from 'rxjs/operators';

@Component({
  selector: 'app-current-holdings',
  templateUrl: './current-holdings.component.html',
  styleUrls: ['./current-holdings.component.css']
})

export class CurrentHoldingsComponent implements OnInit, AfterViewInit {

  currentHoldings: {}[];
  currentHoldColumns: string[] = ['companyName', 'quanity', 'totalAmount', 'purchasePrice', 'stoploss', 'todayPrice', 'todayPnL', 'targetPrice', 'fiftyDayAvgS', 'boughtDate'];
  reminders: string[] = [
    'Avg price of FIG is $58.67(11970/204)',
    'Avgd down figma at $36.51(12203/334)',
    'Avg price - $44.97, 538 qty Jan 12/26'
  ];
  isExpanded = false;
  Is_loading: boolean = false;
  org:any = {
  name: "CEO Office",
  employees: [
    { name: "Alice", email: "alice@company.com" },
    {
      name: "Engineering",
      employees: [
        { name: "Bob", email: "bob@dev.com" },
        {
          name: "DevOps",
          employees: [
            { name: "Charlie", email: "charlie@cloud.com" }
          ]
        }
      ]
    }
  ]
};

@ViewChild('myIn') inputElement!: any;

  ngAfterViewInit() {
    // Correct place to access the element
    console.log('Input value:', this.inputElement);
    this.inputElement.nativeElement.focus(); // Example action: auto-focus
  }

  constructor(private stockService: StockQuoteService) {
    this.currentHoldings = currentHoldings;
  }

  ngOnInit() {
    // this.updateTodayPrices();
  console.log(this.reverseString("hello")); // "olleh"

  console.log(this.findEmployeeEmail(this.org, "Charlie")); 

  }

  reverseString(str: string): string {
    if (str === "") return ""; // Base case: empty string
    return this.reverseString(str.substr(1)) + str.charAt(0);
}

 




 findEmployeeEmail(data: any, targetName: string): string | undefined {
  // 1. Check if this specific object is the one we want
  if (data.name === targetName && data.email) {
    return data.email;
  }

  // 2. If it has an 'employees' array, we need to look inside
  if (data.employees) {
    for (let member of data.employees) {
      // 3. RECURSIVE CALL: search the current member
      const result = this.findEmployeeEmail(member, targetName);
      
      // 4. If the recursive call found something, pass it back up!
      if (result) return result;
    }
  }

  // 5. Base case: If we've looked everywhere and found nothing
  return undefined;
}





  updateTodayPrices() {
    this.currentHoldings.forEach((trade: any) => {
      this.loadQuote(trade)
    });
  }

  getDifferencePerShare(el: any): number {
    return el.todayPrice - el.purchasePrice;
  }

  calculateTodayPnL(el: any): number {
    return el.todayPnL = this.getDifferencePerShare(el) * el.quanity;
  }

  calculatePnlPercent(el: any) {
    return ((this.getDifferencePerShare(el) / el.purchasePrice) * 100);
  }

  toggleReminders() {
    this.isExpanded = !this.isExpanded;
  }

  dismissReminder(index: number) {
    this.reminders.splice(index, 1);
  }

  loadQuote(trade: any) {
    // Initialize per-trade loading
    trade.isLoading = true;

    this.stockService.getQuote(trade.ticker).pipe(
      first() // Ensures we only take the first value, even if hot observable
    ).subscribe({
      next: (res: any) => {
        const result = res.chart?.result?.[0];
        if (result) {
          trade.todayPrice = result.meta.regularMarketPrice;
          trade.todayPnL =
            (trade.todayPrice - trade.purchasePrice) * trade.quanity;
        }
        trade.isLoading = false; // reset spinner
      },
      error: (err) => {
        console.error(`Error fetching ${trade.ticker}:`, err);
        trade.isLoading = false; // reset spinner on error
      }
    });
  }

  onEditPrice(element: any) {
  // Optionally, you can toggle an edit mode here
  element.isEditing = true;

  // Call loadQuote to fetch updated price
  this.loadQuote(element);
}

formatTradeDate(value: string): string {
    return normalizeTradeDate(value);
  }
}
