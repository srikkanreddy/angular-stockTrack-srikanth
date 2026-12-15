import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-side-navbar',
  templateUrl: './side-navbar.component.html',
  styleUrls: ['./side-navbar.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SideNavbarComponent implements OnInit {
  activeTab = 0

  constructor() { }

  ngOnInit(): void {
  }
  navigateTo(tab:number){
  this.activeTab = tab;
  console.log(tab,'tab #')
  }
}
