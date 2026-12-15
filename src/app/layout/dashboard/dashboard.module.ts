import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ToolBarComponent } from './tool-bar/tool-bar.component';
import { AngmaterialModule } from '../../angmaterial/angmaterial.module';
import { SideNavbarComponent } from './side-navbar/side-navbar.component';
import { TradeLearningsComponent } from './side-navbar/trade-learnings/trade-learnings.component';
import { TradeJournalComponent } from './side-navbar/trade-journal/trade-journal.component';
import { FormsModule } from '@angular/forms';
import { CurrentHoldingsComponent } from './side-navbar/current-holdings/current-holdings.component';
import { RiskRewardComponent } from './side-navbar/risk-reward/risk-reward.component';
import { WatchListComponent } from './side-navbar/watch-list/watch-list.component';
import { TradesByTickrComponent } from './side-navbar/trade-summary/trades-by-tickr/trades-by-tickr.component';
import { FundTransactionsComponent } from './side-navbar/fund-transactions/fund-transactions.component';
import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    DashboardComponent,
    ToolBarComponent,
    SideNavbarComponent,
    TradeLearningsComponent,
    TradeJournalComponent,
    CurrentHoldingsComponent,
    RiskRewardComponent,
    WatchListComponent,
    TradesByTickrComponent,
    FundTransactionsComponent
  ],
  imports: [
    CommonModule,
    DashboardRoutingModule,
    AngmaterialModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class DashboardModule { }
