import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuyRetraiteTermsComponent } from './quote-mngquote-buy-retraite-terms.component';

describe('QuoteMngquoteBuyRetraiteTermsComponent', () => {
  let component: QuoteMngquoteBuyRetraiteTermsComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyRetraiteTermsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuyRetraiteTermsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyRetraiteTermsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
