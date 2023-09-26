import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuyAutoSummaryComponent } from './quote-mngquote-buy-auto-summary.component';

describe('QuoteMngquoteBuyAutoSummaryComponent', () => {
  let component: QuoteMngquoteBuyAutoSummaryComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyAutoSummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuyAutoSummaryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyAutoSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
