import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LayoutRoutingModule } from './layout-routing.module';
import { DashboardModule } from './dashboard/dashboard.module';
import {FormsModule}   from '@angular/forms';


@NgModule({
  declarations: [
    // ToolbarMenuComponent
    

  ],
  imports: [
    CommonModule,
    DashboardModule,
    LayoutRoutingModule,
    FormsModule
  ]
})
export class LayoutModule { }
