import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuySolidasTermsComponent } from './quote-mngquote-buy-solidas-terms.component';

describe('QuoteMngquoteBuySolidasTermsComponent', () => {
  let component: QuoteMngquoteBuySolidasTermsComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuySolidasTermsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuySolidasTermsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuySolidasTermsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
