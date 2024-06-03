import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewlifecontMdfyOthersComponent } from "./policy-mngpolicy-viewlifecont-mdfy-others.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { CurrencyPipe } from "@angular/common";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

describe("PolicyMngpolicyViewlifecontMdfyOthersComponent", () => {
  let component: PolicyMngpolicyViewlifecontMdfyOthersComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewlifecontMdfyOthersComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewlifecontMdfyOthersComponent],
      providers: [
        AgentpoliciesServiceService,
        CurrencyPipe,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      PolicyMngpolicyViewlifecontMdfyOthersComponent,
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
