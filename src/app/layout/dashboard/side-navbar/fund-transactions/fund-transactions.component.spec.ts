import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FundTransactionsComponent } from './fund-transactions.component';

describe('FundTransactionsComponent', () => {
  let component: FundTransactionsComponent;
  let fixture: ComponentFixture<FundTransactionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FundTransactionsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FundTransactionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
