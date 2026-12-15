import { Component, OnInit } from '@angular/core';
import { pastTradesData } from '../trade-journal/trade-journal.constants';


@Component({
  selector: 'app-trade-learnings',
  templateUrl: './trade-learnings.component.html',
  styleUrls: ['./trade-learnings.component.css']
})
export class TradeLearningsComponent implements OnInit {
  commentsData = [];
  tradeHistotyData = pastTradesData

  constructor() { 
    this.commentsData = this.tradeHistotyData.map((t:any)=> {
      return {
        "stockName":t.companyName,
        "lesson":t.lesson
      }
    })
  }

  ngOnInit(): void {
   
    console.log(this.commentsData,'cd')
  }

}
