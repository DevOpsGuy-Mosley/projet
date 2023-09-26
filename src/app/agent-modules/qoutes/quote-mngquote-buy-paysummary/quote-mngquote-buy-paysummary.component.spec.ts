import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuyPaysummaryComponent } from './quote-mngquote-buy-paysummary.component';

describe('QuoteMngquoteBuyPaysummaryComponent', () => {
  let component: QuoteMngquoteBuyPaysummaryComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyPaysummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuyPaysummaryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyPaysummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
