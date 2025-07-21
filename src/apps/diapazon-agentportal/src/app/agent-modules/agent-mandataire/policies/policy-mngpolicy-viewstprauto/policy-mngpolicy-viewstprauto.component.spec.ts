import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewstprautoComponent } from "./policy-mngpolicy-viewstprauto.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { PolicyMngpolicyViewautoContractComponent } from "../policy-mngpolicy-viewauto-contract/policy-mngpolicy-viewauto-contract.component";
import { PolicyMngpolicyViewautoSubscriberComponent } from "../policy-mngpolicy-viewauto-subscriber/policy-mngpolicy-viewauto-subscriber.component";
import { PolicyMngpolicyViewautoVehicleComponent } from "../policy-mngpolicy-viewauto-vehicle/policy-mngpolicy-viewauto-vehicle.component";
import { PolicyMngpolicyViewautoSummaryComponent } from "../policy-mngpolicy-viewauto-summary/policy-mngpolicy-viewauto-summary.component";

describe("PolicyMngpolicyViewstprautoComponent", () => {
  let component: PolicyMngpolicyViewstprautoComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewstprautoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        PolicyMngpolicyViewstprautoComponent,
        PolicyMngpolicyViewautoContractComponent,
        PolicyMngpolicyViewautoSubscriberComponent,
        PolicyMngpolicyViewautoVehicleComponent,
        PolicyMngpolicyViewautoSummaryComponent,
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewstprautoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
