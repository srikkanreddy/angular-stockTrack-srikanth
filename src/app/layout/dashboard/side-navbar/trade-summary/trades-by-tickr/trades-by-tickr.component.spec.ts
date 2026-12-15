import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TradesByTickrComponent } from './trades-by-tickr.component';

describe('TradesByTickrComponent', () => {
  let component: TradesByTickrComponent;
  let fixture: ComponentFixture<TradesByTickrComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TradesByTickrComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TradesByTickrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
