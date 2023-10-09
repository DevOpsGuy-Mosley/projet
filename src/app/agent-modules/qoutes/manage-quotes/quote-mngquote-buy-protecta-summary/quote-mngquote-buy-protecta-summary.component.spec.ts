import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuyProtectaSummaryComponent } from './quote-mngquote-buy-protecta-summary.component';

describe('QuoteMngquoteBuyProtectaSummaryComponent', () => {
  let component: QuoteMngquoteBuyProtectaSummaryComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyProtectaSummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuyProtectaSummaryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyProtectaSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
