import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewvhclComponent } from "./policy-mngpolicy-viewvhcl.component";
import { MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA, MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";

describe("PolicyMngpolicyViewvhclComponent", () => {
  let component: PolicyMngpolicyViewvhclComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewvhclComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewvhclComponent],
      providers: [
        AgentpoliciesServiceService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewvhclComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
