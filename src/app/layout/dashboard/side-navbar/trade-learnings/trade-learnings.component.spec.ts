import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TradeLearningsComponent } from './trade-learnings.component';

describe('TradeLearningsComponent', () => {
  let component: TradeLearningsComponent;
  let fixture: ComponentFixture<TradeLearningsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TradeLearningsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TradeLearningsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
