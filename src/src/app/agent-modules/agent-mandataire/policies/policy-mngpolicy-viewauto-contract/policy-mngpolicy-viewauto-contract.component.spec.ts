import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewautoContractComponent } from "./policy-mngpolicy-viewauto-contract.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { PolicyUpdateServiceService } from "&app/agent-modules/services/policy-update-service.service";
import { DatePipe, CurrencyPipe } from "@angular/common";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

describe("PolicyMngpolicyViewautoContractComponent", () => {
  let component: PolicyMngpolicyViewautoContractComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewautoContractComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewautoContractComponent],
      providers: [
        DatePipe,
        PolicyUpdateServiceService,
        AgentpoliciesServiceService,
        CurrencyPipe,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewautoContractComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
