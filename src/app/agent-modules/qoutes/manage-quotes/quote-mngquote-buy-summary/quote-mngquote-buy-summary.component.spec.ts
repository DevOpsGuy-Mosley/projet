import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuySummaryComponent } from './quote-mngquote-buy-summary.component';

describe('QuoteMngquoteBuySummaryComponent', () => {
  let component: QuoteMngquoteBuySummaryComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuySummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuySummaryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuySummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
