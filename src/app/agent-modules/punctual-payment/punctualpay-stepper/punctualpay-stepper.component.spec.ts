import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PunctualpayStepperComponent } from './punctualpay-stepper.component';

describe('PunctualpayStepperComponent', () => {
  let component: PunctualpayStepperComponent;
  let fixture: ComponentFixture<PunctualpayStepperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PunctualpayStepperComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PunctualpayStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
