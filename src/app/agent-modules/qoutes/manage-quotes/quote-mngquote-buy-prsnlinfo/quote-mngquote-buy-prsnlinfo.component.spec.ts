import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuyPrsnlinfoComponent } from './quote-mngquote-buy-prsnlinfo.component';

describe('QuoteMngquoteBuyPrsnlinfoComponent', () => {
  let component: QuoteMngquoteBuyPrsnlinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyPrsnlinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuyPrsnlinfoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyPrsnlinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
