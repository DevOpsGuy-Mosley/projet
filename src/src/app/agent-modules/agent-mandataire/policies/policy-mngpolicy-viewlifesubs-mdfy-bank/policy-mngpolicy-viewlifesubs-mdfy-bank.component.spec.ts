import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewlifesubsMdfyBankComponent } from "./policy-mngpolicy-viewlifesubs-mdfy-bank.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

describe("PolicyMngpolicyViewlifesubsMdfyBankComponent", () => {
  let component: PolicyMngpolicyViewlifesubsMdfyBankComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewlifesubsMdfyBankComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewlifesubsMdfyBankComponent],
      providers: [
        AgentpoliciesServiceService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      PolicyMngpolicyViewlifesubsMdfyBankComponent,
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
