import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CalculationsRoutingModule } from './calculations-routing.module';
import { RiskAnalysisComponent } from './risk-analysis/risk-analysis.component';


@NgModule({
  declarations: [
    RiskAnalysisComponent
  ],
  imports: [
    CommonModule,
    CalculationsRoutingModule
  ]
})
export class CalculationsModule { }
