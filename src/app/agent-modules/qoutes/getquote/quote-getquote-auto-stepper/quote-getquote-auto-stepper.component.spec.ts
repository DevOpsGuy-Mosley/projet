import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteGetquoteAutoStepperComponent } from './quote-getquote-auto-stepper.component';

describe('QuoteGetquoteAutoStepperComponent', () => {
  let component: QuoteGetquoteAutoStepperComponent;
  let fixture: ComponentFixture<QuoteGetquoteAutoStepperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteGetquoteAutoStepperComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteAutoStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
