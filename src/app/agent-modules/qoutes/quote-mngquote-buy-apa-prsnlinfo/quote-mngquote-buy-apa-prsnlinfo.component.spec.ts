import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuyApaPrsnlinfoComponent } from './quote-mngquote-buy-apa-prsnlinfo.component';

describe('QuoteMngquoteBuyApaPrsnlinfoComponent', () => {
  let component: QuoteMngquoteBuyApaPrsnlinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyApaPrsnlinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuyApaPrsnlinfoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyApaPrsnlinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
