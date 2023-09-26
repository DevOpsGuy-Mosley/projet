import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuyApaTermsComponent } from './quote-mngquote-buy-apa-terms.component';

describe('QuoteMngquoteBuyApaTermsComponent', () => {
  let component: QuoteMngquoteBuyApaTermsComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyApaTermsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuyApaTermsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyApaTermsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
