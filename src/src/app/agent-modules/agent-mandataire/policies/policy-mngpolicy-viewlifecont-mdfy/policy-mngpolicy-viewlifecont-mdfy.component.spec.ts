import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewlifecontMdfyComponent } from "./policy-mngpolicy-viewlifecont-mdfy.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";

describe("PolicyMngpolicyViewlifecontMdfyComponent", () => {
  let component: PolicyMngpolicyViewlifecontMdfyComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewlifecontMdfyComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewlifecontMdfyComponent],
      providers: [
        AgentpoliciesServiceService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewlifecontMdfyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
