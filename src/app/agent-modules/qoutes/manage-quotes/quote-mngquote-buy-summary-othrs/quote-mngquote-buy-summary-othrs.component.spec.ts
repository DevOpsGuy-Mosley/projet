import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuySummaryOthrsComponent } from './quote-mngquote-buy-summary-othrs.component';

describe('QuoteMngquoteBuySummaryOthrsComponent', () => {
  let component: QuoteMngquoteBuySummaryOthrsComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuySummaryOthrsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuySummaryOthrsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuySummaryOthrsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
