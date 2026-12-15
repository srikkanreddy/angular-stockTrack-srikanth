// stock.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class StockQuoteService {

  constructor(private http: HttpClient) {}

getQuote(symbol: string) {
  const target = `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?interval=1d`;

  const url = `https://api.allorigins.win/raw?url=${encodeURIComponent(target)}`;

  return this.http.get(url);
}


}

