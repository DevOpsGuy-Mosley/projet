import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewstprComponent } from "./policy-mngpolicy-viewstpr.component";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { ReactiveFormsModule } from "@angular/forms";
import { CustomMaterialModule } from "&app/custom-material-ui/custom-material-ui.module";
import { HttpClientModule } from "@angular/common/http";

describe("PolicyMngpolicyViewstprComponent", () => {
  let component: PolicyMngpolicyViewstprComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewstprComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewstprComponent],
      providers: [AgentpoliciesServiceService],
      imports: [ReactiveFormsModule, HttpClientModule, CustomMaterialModule],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewstprComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
