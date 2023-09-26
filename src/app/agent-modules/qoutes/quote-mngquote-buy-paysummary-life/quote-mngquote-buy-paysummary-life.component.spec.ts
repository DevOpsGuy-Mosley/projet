import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuyPaysummaryLifeComponent } from './quote-mngquote-buy-paysummary-life.component';

describe('QuoteMngquoteBuyPaysummaryLifeComponent', () => {
  let component: QuoteMngquoteBuyPaysummaryLifeComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyPaysummaryLifeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuyPaysummaryLifeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyPaysummaryLifeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
