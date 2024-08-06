import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMotoViewStepperComponent } from "./policy-moto-view-stepper.component";

describe("PolicyMotoViewStepperComponent", () => {
  let component: PolicyMotoViewStepperComponent;
  let fixture: ComponentFixture<PolicyMotoViewStepperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMotoViewStepperComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMotoViewStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
