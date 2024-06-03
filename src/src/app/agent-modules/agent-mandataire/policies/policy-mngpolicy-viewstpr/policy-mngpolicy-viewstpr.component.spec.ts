import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewstprComponent } from "./policy-mngpolicy-viewstpr.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { PolicyMngpolicyViewinsComponent } from "../policy-mngpolicy-viewins/policy-mngpolicy-viewins.component";
import { PolicyMngpolicyViewcontComponent } from "../policy-mngpolicy-viewcont/policy-mngpolicy-viewcont.component";
import { PolicyMngpolicyViewbenfComponent } from "../policy-mngpolicy-viewbenf/policy-mngpolicy-viewbenf.component";
import { PolicyMngpolicyViewsummaryComponent } from "../policy-mngpolicy-viewsummary/policy-mngpolicy-viewsummary.component";

describe("PolicyMngpolicyViewstprComponent", () => {
  let component: PolicyMngpolicyViewstprComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewstprComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        PolicyMngpolicyViewstprComponent,
        PolicyMngpolicyViewinsComponent,
        PolicyMngpolicyViewcontComponent,
        PolicyMngpolicyViewbenfComponent,
        PolicyMngpolicyViewsummaryComponent,
      ],
      providers: [
        AgentpoliciesServiceService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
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
