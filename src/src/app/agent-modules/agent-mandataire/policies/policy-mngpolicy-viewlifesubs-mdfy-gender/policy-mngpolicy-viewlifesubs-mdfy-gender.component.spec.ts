import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewlifesubsMdfyGenderComponent } from "./policy-mngpolicy-viewlifesubs-mdfy-gender.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

describe("PolicyMngpolicyViewlifesubsMdfyGenderComponent", () => {
  let component: PolicyMngpolicyViewlifesubsMdfyGenderComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewlifesubsMdfyGenderComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewlifesubsMdfyGenderComponent],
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
      PolicyMngpolicyViewlifesubsMdfyGenderComponent,
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
