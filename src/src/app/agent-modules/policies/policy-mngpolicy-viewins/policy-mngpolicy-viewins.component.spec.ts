import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewinsComponent } from "./policy-mngpolicy-viewins.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { DatePipe } from "@angular/common";

describe("PolicyMngpolicyViewinsComponent", () => {
  let component: PolicyMngpolicyViewinsComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewinsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewinsComponent],
      providers: [DatePipe, AgentpoliciesServiceService],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewinsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
