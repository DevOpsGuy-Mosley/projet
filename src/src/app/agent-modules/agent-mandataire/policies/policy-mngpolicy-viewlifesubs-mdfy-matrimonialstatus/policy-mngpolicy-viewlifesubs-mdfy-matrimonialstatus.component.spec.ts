import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewlifesubsMdfyMatrimonialstatusComponent } from "./policy-mngpolicy-viewlifesubs-mdfy-matrimonialstatus.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

describe("PolicyMngpolicyViewlifesubsMdfyMatrimonialstatusComponent", () => {
  let component: PolicyMngpolicyViewlifesubsMdfyMatrimonialstatusComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewlifesubsMdfyMatrimonialstatusComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewlifesubsMdfyMatrimonialstatusComponent],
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
      PolicyMngpolicyViewlifesubsMdfyMatrimonialstatusComponent,
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
