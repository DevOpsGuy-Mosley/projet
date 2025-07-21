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
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { MatStepper, MatStepperModule } from "@angular/material/stepper";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { DatePipeTransformService } from "&app/@core/services/datePipe-transform-service";
import { FILES } from "&app/@shares/constants";
import { CdkStepper } from "@angular/cdk/stepper";
import { By } from "@angular/platform-browser";
import { DatePipe } from "@angular/common";
import {
  BeneficiaryFormGroup,
  Gender,
  PaymentMethod,
  RelationshipCode,
} from "&app/agent-modules/models/molo-molo.module";

const mockTranslationService = {
  handleTranslation: jasmine.createSpy("handleTranslation"),
};

const mockBeneficiaryFormsDAta = {
  beneficiaryType: "OTHER",
  beneficiaries: [
    {
      firstnameBeneficiary: "test beneficiaire",
      lastnameBeneficiary: "test beneficiaire",
      birthdateBeneficiary: "04/06/1987",
      idCardTypeBeneficiary: "CNI",
      idNumberBeneficiary: "LC0125487",
      phoneBeneficiary: "0550290013",
      percentage: 30,
      relationship: RelationshipCode.Father,
      uploadIdDocumentBeneficiary: FILES,
      email: "beneficiary@example.com",
      gender: Gender.MALE, // or use a valid Gender enum value if required
    },
  ],
};

const mocksommaryFormsData = {
  email: "agent@example.com",
  customerID: "",
  firstname: "test",
  lastname: "test",
  birthdate: "04/06/1987",
  birthplace: "Abidjan",
  phone: "0756890013",

  matrimonialstatus: "MARED",
  idCardType: "CNI",
  idNumber: "Q0154786",
  gender: "MALE",
  uploadIdDocument: FILES,
  address: "Cocody",
  postalAddress: "BP_45",
  accountNumber: 0,
  agentCode: "DP_5847",
  profession: "dev",
  employer: "Box",
  rib: "00125487999",
  beneficiaryType: mockBeneficiaryFormsDAta.beneficiaryType,
  beneficiaries: mockBeneficiaryFormsDAta.beneficiaries,
  idDiapazon: "DP_1747",
  sign: "xxxwsshwxvfdnbn",
};

describe("SubscriptionMoloMoloComponent", () => {
  let component: SubscriptionMoloMoloComponent;
  let fixture: ComponentFixture<SubscriptionMoloMoloComponent>;
  let datePipeSpy: jasmine.SpyObj<DatePipe>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj("DatePipe", ["transform"]);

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
        { provide: DatePipe, useValue: spy },
        { provide: TranslationService, useValue: mockTranslationService },
        { provide: DatePipeTransformService, useValue: {} },
        { provide: CdkStepper, useValue: {} },
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(SubscriptionMoloMoloComponent);
    component = fixture.componentInstance;
    datePipeSpy = TestBed.inject(DatePipe) as jasmine.SpyObj<DatePipe>;

    // Stub the form structure
    component.subscriptionMoloMoloForms = new FormGroup({
      emailExistForm: new FormBuilder().group({
        email: ["", [Validators.required, Validators.email]],
      }),
      moloMoloInsuredForms: new FormBuilder().group({
        customerID: [""],
        firstname: ["", Validators.required],
        lastname: ["", Validators.required],
        birthdate: ["", Validators.required],
        birthplace: ["", Validators.required],
        phone: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],

        matrimonialstatus: ["", Validators.required],
        idCardType: ["", Validators.required],
        idNumber: ["", Validators.required],
        gender: ["", Validators.required],
        uploadIdDocument: [FILES, Validators.required],
        address: [""],
        postalAddress: [""],
        accountNumber: [0],
        agentCode: [""],
        profession: [""],
        employer: [""],
        rib: [""],
        idDiapazon: [""],
      }),
      beneficiaryForms: new FormBuilder().group({
        beneficiaryType: ["", Validators.required],
        beneficiaries: new FormBuilder().array<BeneficiaryFormGroup>([
          component.createOneBeneficiaryGroup(),
        ]),
      }),
      sommaryForms: new FormBuilder().group({
        customerID: [""],
        email: [""],
        firstname: [""],
        lastname: [""],
        birthdate: [""],
        birthplace: [""],
        phone: [""],

        matrimonialstatus: [""],
        idCardType: [""],
        idNumber: [""],
        gender: [""],
        uploadIdDocument: [FILES],
        address: [""],
        postalAddress: [""],
        accountNumber: [0],
        agentCode: [""],
        profession: [""],
        employer: [""],
        rib: [""],

        beneficiaryType: [""],
        beneficiaries: new FormBuilder().array<BeneficiaryFormGroup>([
          component.createOneBeneficiaryGroup(),
        ]),
        idDiapazon: [""],
        sign: ["", Validators.required],
      }),
      moloPaymentForms: new FormBuilder().group({
        cumulativeContributionsAmount: [0, Validators.required],
        totalAmountPayable: [0, Validators.required],
        paymentPhoneNumber: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
        paymentMethod: [PaymentMethod.UNKNOWN, Validators.required],
      }),
    });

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

  it("should format date using dateTransform", () => {
    const inputDate = new Date("2023-01-01");
    datePipeSpy.transform.and.returnValue("01/01/2023");

    const result = component.dateTransform(inputDate);
    expect(datePipeSpy.transform).toHaveBeenCalledWith(inputDate, "dd/MM/yyyy");
    expect(result).toBe("01/01/2023");
  });

  it("should fallback to empty string if datepipe returns null", () => {
    const inputDate = new Date("invalid-date");
    datePipeSpy.transform.and.returnValue(null);

    const result = component.dateTransform(inputDate);
    expect(result).toBe("");
  });

  it("formatDate should delegate to dateTransform", () => {
    datePipeSpy.transform.and.returnValue("05/06/2025");

    const result = component.formatDate("2025-06-05");
    expect(result).toBe("05/06/2025");
    expect(datePipeSpy.transform).toHaveBeenCalled();
  });

  it("should correctly transform insured data", () => {
    const mockData = {
      birthdate: "2000-01-01",
      matrimonialstatus: "SINGLE",
      gender: "MALE",
      idCardType: "ID",
      firstName: "John",
    };

    spyOn(component as any, "formatDate").and.returnValue("01/01/2000");
    spyOn(component as any, "handleMatrimonialstatusMap").and.returnValue(
      "Single",
    );
    spyOn(component as any, "handleGenderMap").and.returnValue("Male");
    spyOn(component as any, "handleIdCardTypeMap").and.returnValue(
      "National ID",
    );
    spyOn(component as any, "getTranslatedLabel").and.callFake(
      (val: string) => `translated-${val}`,
    );

    const result = (component as any).getInsuredData(mockData);

    expect(result).toEqual({
      ...mockData,
      birthdate: "01/01/2000",
      matrimonialstatus: "translated-Single",
      gender: "translated-Male",
      idCardType: "translated-National ID",
    });

    expect((component as any).formatDate).toHaveBeenCalledWith(
      new Date("2000-01-01"),
    );
    expect((component as any).handleMatrimonialstatusMap).toHaveBeenCalledWith(
      "SINGLE",
    );
    expect((component as any).handleGenderMap).toHaveBeenCalledWith("MALE");
    expect((component as any).handleIdCardTypeMap).toHaveBeenCalledWith("ID");
    expect((component as any).getTranslatedLabel).toHaveBeenCalledTimes(3);
  });

  it("should correctly transform beneficiary data", () => {
    const mockData = {
      beneficiaryType: "PRIMARY",
      name: "Alice",
    };

    // Spying on private methods
    spyOn(component as any, "handleBeneficiaryTypeMap").and.returnValue(
      "Primary Beneficiary",
    );
    spyOn(component as any, "gethandleTranslateMessage").and.returnValue(
      "translated-Primary Beneficiary",
    );

    const result = (component as any).getBeneficiaryData(mockData);

    expect(result).toEqual({
      name: "Alice",
      beneficiaryType: "translated-Primary Beneficiary",
    });

    expect((component as any).handleBeneficiaryTypeMap).toHaveBeenCalledWith(
      "PRIMARY",
    );
    expect((component as any).gethandleTranslateMessage).toHaveBeenCalledWith(
      "Primary Beneficiary",
    );
  });

  it("should patch summary form values correctly when event is true", () => {
    // Spy on internal transformation methods
    spyOn(component as any, "getInsuredData").and.returnValue(
      mocksommaryFormsData,
    );
    spyOn(component as any, "getBeneficiaryData").and.returnValue(
      mockBeneficiaryFormsDAta,
    );

    const patchSpy = spyOn(
      component.subscriptionMoloMoloForms.get("sommaryForms"),
      "patchValue",
    );

    component.subscriptionMoloMoloForms
      .get("beneficiaryForms")
      ?.patchValue(mockBeneficiaryFormsDAta);

    component.handleSetSommaryFormsValues(true);

    expect(component.isOtherToSpecify).toBeTrue();

    expect(patchSpy).toHaveBeenCalledWith(mocksommaryFormsData);
  });

  it("should not patch anything if event is false", () => {
    const patchSpy = spyOn(
      component.subscriptionMoloMoloForms.get("sommaryForms"),
      "patchValue",
    );

    component.handleSetSommaryFormsValues(false);

    expect(patchSpy).not.toHaveBeenCalled();
  });
});
