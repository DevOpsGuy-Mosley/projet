import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewcontComponent } from "./policy-mngpolicy-viewcont.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { PolicyUpdateServiceService } from "&app/agent-modules/services/policy-update-service.service";
import { DatePipe, CurrencyPipe } from "@angular/common";

describe("PolicyMngpolicyViewcontComponent", () => {
  let component: PolicyMngpolicyViewcontComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewcontComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewcontComponent],
      providers: [
        DatePipe,
        PolicyUpdateServiceService,
        AgentpoliciesServiceService,
        CurrencyPipe,
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewcontComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
