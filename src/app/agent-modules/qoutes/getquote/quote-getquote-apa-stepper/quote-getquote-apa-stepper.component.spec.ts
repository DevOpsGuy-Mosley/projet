import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteGetquoteApaStepperComponent } from './quote-getquote-apa-stepper.component';

describe('QuoteGetquoteApaStepperComponent', () => {
  let component: QuoteGetquoteApaStepperComponent;
  let fixture: ComponentFixture<QuoteGetquoteApaStepperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteGetquoteApaStepperComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteApaStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
