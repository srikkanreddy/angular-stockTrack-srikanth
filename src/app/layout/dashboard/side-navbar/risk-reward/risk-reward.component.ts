import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-risk-reward',
  templateUrl: './risk-reward.component.html',
  styleUrls: ['./risk-reward.component.css']
})
export class RiskRewardComponent implements OnInit {
  gainOrLoss: number;
  today= new Date()
  amount=12.3;
  percenageNum=5;
  riskAmount = 200;
  stopLoss=9;
  currentPrice = 10;
  targetPrice= 11;
  investAmount = 5000;
  csp=12.3;

  constructor() { }

  ngOnInit(): void {
  }
  calculate(val,atPercent){
    let x
     if (val >0){x=(val * atPercent) / 100;}
     return x ||0
  }
  grandTotal(val, atPercent, type){
    if(type=='add'){
    return val+ this.calculate(val,atPercent)
    }else{
      return val- this.calculate(val,atPercent)
    }
  };

  calculateStockQty(risk,cp, sl):number{
    let expectingLoss = risk;
    let stoploss = cp-sl
    if (stoploss <=0){
      return 
    }else{
      return risk/stoploss
    }
  }
}
