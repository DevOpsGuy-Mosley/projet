import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuyAutoPaysummaryComponent } from './quote-mngquote-buy-auto-paysummary.component';

describe('QuoteMngquoteBuyAutoPaysummaryComponent', () => {
  let component: QuoteMngquoteBuyAutoPaysummaryComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyAutoPaysummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuyAutoPaysummaryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyAutoPaysummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
