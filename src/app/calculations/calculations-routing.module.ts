import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RiskAnalysisComponent } from './risk-analysis/risk-analysis.component';

const routes: Routes = [
  {
    path: '',
    component: RiskAnalysisComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CalculationsRoutingModule { }
