import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteGetquoteRetraiteStepperComponent } from './quote-getquote-retraite-stepper.component';

describe('QuoteGetquoteRetraiteStepperComponent', () => {
  let component: QuoteGetquoteRetraiteStepperComponent;
  let fixture: ComponentFixture<QuoteGetquoteRetraiteStepperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteGetquoteRetraiteStepperComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteRetraiteStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
