import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuyProtectaTermsComponent } from './quote-mngquote-buy-protecta-terms.component';

describe('QuoteMngquoteBuyProtectaTermsComponent', () => {
  let component: QuoteMngquoteBuyProtectaTermsComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyProtectaTermsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuyProtectaTermsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyProtectaTermsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
