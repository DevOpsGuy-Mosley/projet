import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuyApaSummaryComponent } from './quote-mngquote-buy-apa-summary.component';

describe('QuoteMngquoteBuyApaSummaryComponent', () => {
  let component: QuoteMngquoteBuyApaSummaryComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyApaSummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuyApaSummaryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyApaSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
