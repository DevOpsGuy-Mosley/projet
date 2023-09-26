import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteGetquoteSolidasStepperComponent } from './quote-getquote-solidas-stepper.component';

describe('QuoteGetquoteSolidasStepperComponent', () => {
  let component: QuoteGetquoteSolidasStepperComponent;
  let fixture: ComponentFixture<QuoteGetquoteSolidasStepperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteGetquoteSolidasStepperComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteSolidasStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
