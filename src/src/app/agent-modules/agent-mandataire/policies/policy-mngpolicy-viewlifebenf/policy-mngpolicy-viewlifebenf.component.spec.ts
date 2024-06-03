import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewlifebenfComponent } from "./policy-mngpolicy-viewlifebenf.component";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { PolicyUpdateServiceService } from "&app/agent-modules/services/policy-update-service.service";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

describe("PolicyMngpolicyViewlifebenfComponent", () => {
  let component: PolicyMngpolicyViewlifebenfComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewlifebenfComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewlifebenfComponent],
      providers: [
        AgentpoliciesServiceService,
        PolicyUpdateServiceService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewlifebenfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
