import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuyMedicdtlsComponent } from './quote-mngquote-buy-medicdtls.component';

describe('QuoteMngquoteBuyMedicdtlsComponent', () => {
  let component: QuoteMngquoteBuyMedicdtlsComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyMedicdtlsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuyMedicdtlsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyMedicdtlsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
