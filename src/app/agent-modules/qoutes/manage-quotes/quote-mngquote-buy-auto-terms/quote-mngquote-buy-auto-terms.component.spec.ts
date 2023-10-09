import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuyAutoTermsComponent } from './quote-mngquote-buy-auto-terms.component';

describe('QuoteMngquoteBuyAutoTermsComponent', () => {
  let component: QuoteMngquoteBuyAutoTermsComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyAutoTermsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuyAutoTermsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyAutoTermsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
