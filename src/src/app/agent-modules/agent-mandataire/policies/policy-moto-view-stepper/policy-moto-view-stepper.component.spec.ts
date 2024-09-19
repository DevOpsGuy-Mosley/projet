import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMotoViewStepperComponent } from "./policy-moto-view-stepper.component";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";

describe("PolicyMotoViewStepperComponent", () => {
  let component: PolicyMotoViewStepperComponent;
  let fixture: ComponentFixture<PolicyMotoViewStepperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMotoViewStepperComponent],
      imports: [HttpClientTestingModule],
      providers: [AgentpoliciesServiceService],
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
