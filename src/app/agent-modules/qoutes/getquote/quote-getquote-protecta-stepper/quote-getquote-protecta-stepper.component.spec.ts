import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteGetquoteProtectaStepperComponent } from './quote-getquote-protecta-stepper.component';

describe('QuoteGetquoteProtectaStepperComponent', () => {
  let component: QuoteGetquoteProtectaStepperComponent;
  let fixture: ComponentFixture<QuoteGetquoteProtectaStepperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteGetquoteProtectaStepperComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteProtectaStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
