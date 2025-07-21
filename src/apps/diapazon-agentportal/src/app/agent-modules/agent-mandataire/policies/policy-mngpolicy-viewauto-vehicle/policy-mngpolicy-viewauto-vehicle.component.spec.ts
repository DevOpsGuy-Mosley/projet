import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewautoVehicleComponent } from "./policy-mngpolicy-viewauto-vehicle.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { PolicyUpdateServiceService } from "&app/agent-modules/services/policy-update-service.service";
import { CurrencyPipe } from "@angular/common";

describe("PolicyMngpolicyViewautoVehicleComponent", () => {
  let component: PolicyMngpolicyViewautoVehicleComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewautoVehicleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewautoVehicleComponent],
      providers: [
        PolicyUpdateServiceService,
        AgentpoliciesServiceService,
        CurrencyPipe,
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewautoVehicleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
