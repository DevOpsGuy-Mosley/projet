import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuyApaContdtlsComponent } from './quote-mngquote-buy-apa-contdtls.component';

describe('QuoteMngquoteBuyApaContdtlsComponent', () => {
  let component: QuoteMngquoteBuyApaContdtlsComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyApaContdtlsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuyApaContdtlsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyApaContdtlsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
