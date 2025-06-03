import {
  ComponentFixture,
  fakeAsync,
  TestBed,
  tick,
} from "@angular/core/testing";

import { SubscriptionMoloMoloComponent } from "./subscription-molo-molo.component";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { TranslateLoader, TranslateModule } from "@ngx-translate/core";
import { NO_ERRORS_SCHEMA } from "@angular/core";
import { HttpLoaderFactory, TranslationService } from "&app/@core/utils";
import { HttpClient } from "@angular/common/http";
import { FormBuilder, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatStepper, MatStepperModule } from "@angular/material/stepper";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { DatePipeTransformService } from "&app/@core/services/datePipe-transform-service";
import { FILES } from "&app/@shares/constants";
import { CdkStepper } from "@angular/cdk/stepper";
import { By } from "@angular/platform-browser";

const mockTranslationService = {
  handleTranslation: jasmine.createSpy("handleTranslation"),
};

describe("SubscriptionMoloMoloComponent", () => {
  let component: SubscriptionMoloMoloComponent;
  let fixture: ComponentFixture<SubscriptionMoloMoloComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule,
        FormsModule,
        ReactiveFormsModule,
        MatStepperModule,
        BrowserAnimationsModule,

        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useFactory: HttpLoaderFactory,
            deps: [HttpClient],
          },
        }),
      ],
      declarations: [SubscriptionMoloMoloComponent],
      providers: [
        FormBuilder,
        { provide: TranslationService, useValue: mockTranslationService },
        { provide: DatePipeTransformService, useValue: {} },
        { provide: CdkStepper, useValue: {} },
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(SubscriptionMoloMoloComponent);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should create the component and initialize form", () => {
    expect(component).toBeTruthy();
    expect(component.subscriptionMoloMoloForms).toBeTruthy();

    // Check one of the nested form controls
    const emailControl = component.subscriptionMoloMoloForms.get(
      "emailExistForm.email",
    );
    expect(emailControl).toBeTruthy();
    expect(emailControl?.validator).toBeDefined();
  });

  it("should call handleTranslation in constructor", () => {
    expect(mockTranslationService.handleTranslation).toHaveBeenCalled();
  });

  it("should mark phone number invalid when set to wrong format", () => {
    const phoneControl = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms.phone",
    );

    phoneControl?.setValue("123"); // too short
    expect(phoneControl?.valid).toBeFalse();
  });

  it("should validate beneficiaryType as required", () => {
    const beneficiaryTypeControl = component.subscriptionMoloMoloForms.get(
      "beneficiaryForms.beneficiaryType",
    );
    beneficiaryTypeControl?.setValue("");
    expect(beneficiaryTypeControl?.valid).toBeFalse();
  });

  it("should create subscriptionMoloMoloForms form with all groups and controls", () => {
    component.handlesubscriptionSteperFormsForms();

    const form = component.subscriptionMoloMoloForms;

    expect(form.contains("emailExistForm")).toBeTrue();
    expect(form.contains("moloMoloInsuredForms")).toBeTrue();
    expect(form.contains("beneficiaryForms")).toBeTrue();
    expect(form.contains("sommaryForms")).toBeTrue();
    expect(form.contains("moloPaymentForms")).toBeTrue();

    const emailCtrl = form.get("emailExistForm.email");
    expect(emailCtrl?.validator).toBeTruthy();
    emailCtrl?.setValue("");
    expect(emailCtrl?.valid).toBeFalse();
  });

  it("should create a beneficiary form group with default values", () => {
    const group = component.createOneBeneficiaryGroup();

    expect(group).toBeTruthy();
    expect(group.get("firstnameBeneficiary")?.value).toBe("");
    expect(group.get("lastnameBeneficiary")?.value).toBe("");
    expect(group.get("birthdateBeneficiary")?.value).toBe("");
    expect(group.get("idCardTypeBeneficiary")?.value).toBe("");
    expect(group.get("idNumberBeneficiary")?.value).toBe("");
    expect(group.get("phoneBeneficiary")?.value).toBe("");
    expect(group.get("relationship")?.value).toBe("");
    expect(group.get("percentage")?.value).toBe(0);
    expect(group.get("uploadIdDocumentBeneficiary")?.value).toEqual(FILES);
  });

  it("should not throw error when setting selectedIndex to 1", fakeAsync(() => {
    expect(() => {
      component.myStepper = {
        selectedIndex: 1,
      } as MatStepper;
      tick();
    }).not.toThrow();
  }));

  it("should set isEmailExit to true and move stepper to index 1 after timeout", fakeAsync(() => {
    component.myStepper = {
      selectedIndex: 0,
    } as MatStepper;
    component.handleEmailExitFormGoToNext(true);

    expect(component.isEmailExit).toBeTrue();

    tick(1); // fast forward the timeout
    expect(component.myStepper.selectedIndex).toBe(1);
  }));

  it("should render the stepper with step 1 selected by default", () => {
    const stepper = fixture.debugElement.query(
      By.css("mat-horizontal-stepper"),
    );
    expect(stepper).toBeTruthy();
    expect(component.selectedIndex).toBe(0);
  });

  it("should return correct label for a valid key", () => {
    const result = component.handleBeneficiaryTypeMap(
      "SpouseChildrenBornUnborn",
    );
    expect(result).toBe("molo_molo_beneficiary_type01");
  });
});
