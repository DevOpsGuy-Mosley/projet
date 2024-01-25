import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewlifesubsMdfyGenderComponent } from "./policy-mngpolicy-viewlifesubs-mdfy-gender.component";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { HttpClientModule } from "@angular/common/http";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";

describe("PolicyMngpolicyViewlifesubsMdfyGenderComponent", () => {
  let component: PolicyMngpolicyViewlifesubsMdfyGenderComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewlifesubsMdfyGenderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewlifesubsMdfyGenderComponent],
      imports: [FormsModule, ReactiveFormsModule, HttpClientModule],
      providers: [AgentpoliciesServiceService],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      PolicyMngpolicyViewlifesubsMdfyGenderComponent,
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
