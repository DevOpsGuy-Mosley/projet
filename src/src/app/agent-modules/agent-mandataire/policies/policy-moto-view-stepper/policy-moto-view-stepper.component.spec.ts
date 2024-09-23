import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMotoViewStepperComponent } from "./policy-moto-view-stepper.component";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { RouterTestingModule } from "@angular/router/testing";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { DatePipe } from "@angular/common";
import { MatStepperModule } from "@angular/material/stepper";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
} from "@ngx-translate/core";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { ContractInfoFormsComponent } from "./contract-info-forms/contract-info-forms.component";
import { SubscriberInfoFormsComponent } from "./subscriber-info-forms/subscriber-info-forms.component";
import { InsuredInfoFormsComponent } from "./insured-info-forms/insured-info-forms.component";
import { SommaryMotoViewComponent } from "./sommary-moto-view/sommary-moto-view.component";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatExpansionModule } from "@angular/material/expansion";
import { DateAdapter, MAT_DATE_FORMATS } from "@angular/material/core";
import { CustomDateAdapter } from "&app/@shares/mocks/CustomDateAdapterL";
import { AngularSignaturePadModule } from "@almothafar/angular-signature-pad";

describe("PolicyMotoViewStepperComponent", () => {
  let component: PolicyMotoViewStepperComponent;
  let fixture: ComponentFixture<PolicyMotoViewStepperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        PolicyMotoViewStepperComponent,
        ContractInfoFormsComponent,
        SubscriberInfoFormsComponent,
        InsuredInfoFormsComponent,
        SommaryMotoViewComponent,
      ],
      imports: [
        HttpClientTestingModule,
        RouterTestingModule,
        ReactiveFormsModule,
        MatStepperModule,
        FormsModule,
        NoopAnimationsModule,
        MatFormFieldModule,
        MatInputModule,
        MatDatepickerModule,
        MatExpansionModule,
        AngularSignaturePadModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader, // Fake loader for testing
          },
        }),
      ],
      providers: [
        AgentpoliciesServiceService,
        DatePipe,
        { provide: MAT_DATE_FORMATS, useValue: {} },
        { provide: DateAdapter, useClass: CustomDateAdapter },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMotoViewStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
