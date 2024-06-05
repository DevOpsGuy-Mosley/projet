import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewgaranComponent } from "./policy-mngpolicy-viewgaran.component";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { TranslationService } from "&app/@core/utils";
import { MatStepperModule } from "@angular/material/stepper";
import { MatDialog, MatDialogModule } from "@angular/material/dialog";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { it } from "@faker-js/faker";
import { RouterTestingModule } from "@angular/router/testing";

describe("PolicyMngpolicyViewgaranComponent", () => {
  let component: PolicyMngpolicyViewgaranComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewgaranComponent>;
  const matDialogSpy = jasmine.createSpyObj("MatDialog", ["open"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewgaranComponent],
      providers: [
        AgentpoliciesServiceService,
        TranslationService,
        { provide: MatDialog, useValue: matDialogSpy },
      ],
      imports: [
        MatDialogModule,
        MatStepperModule,
        HttpClientTestingModule,
        RouterTestingModule,
        NoopAnimationsModule,
        MatFormFieldModule,
        MatInputModule,
        ReactiveFormsModule,
        FormsModule,
        ...TRANSLATE_MODULES,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewgaranComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
