import { ComponentFixture, TestBed } from "@angular/core/testing";

import { MoloMoloBeneficiaryFormsComponent } from "./molo-molo-beneficiary-forms.component";
import { DatePipeTransformService } from "&app/@core/services/datePipe-transform-service";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { MatDialog } from "@angular/material/dialog";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { FILES } from "&app/@shares/constants";
import {
  BeneficiaryFormGroup,
  Gender,
  PaymentMethod,
  RelationshipCode,
} from "&app/agent-modules/models/molo-molo.module";
import { CdkStepper } from "@angular/cdk/stepper";
import { MatStepperModule } from "@angular/material/stepper";
import { MatChipsModule } from "@angular/material/chips";
import { MatRadioModule } from "@angular/material/radio";
import { By } from "@angular/platform-browser";

const createOneBeneficiaryGroup = (): BeneficiaryFormGroup => {
  return new FormBuilder().group({
    firstnameBeneficiary: [""],
    lastnameBeneficiary: [""],
    birthdateBeneficiary: [""],
    idCardTypeBeneficiary: [""],
    idNumberBeneficiary: [""],
    phoneBeneficiary: [""],
    email: [""],
    gender: [Gender.DEFAULT],
    relationship: [RelationshipCode.Default],
    percentage: [0],
    uploadIdDocumentBeneficiary: [FILES],
  });
};

describe("MoloMoloBeneficiaryFormsComponent", () => {
  let component: MoloMoloBeneficiaryFormsComponent;
  let fixture: ComponentFixture<MoloMoloBeneficiaryFormsComponent>;
  let mockDatePipeTransformService: jasmine.SpyObj<DatePipeTransformService>;

  beforeEach(async () => {
    const mockDatePipeTransformServiceSpy = jasmine.createSpyObj(
      "DatePipeTransformService",
      ["dateTransfom"],
    );
    const mockDateAdapterSpy = jasmine.createSpy("setLocale");
    const mockMatDialog = jasmine.createSpyObj("MatDialog", ["open"]);

    await TestBed.configureTestingModule({
      imports: [
        MoloMoloBeneficiaryFormsComponent,
        MatStepperModule,
        ReactiveFormsModule,
        MatChipsModule,
        MatRadioModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
      providers: [
        FormBuilder,
        {
          provide: DatePipeTransformService,
          useValue: mockDatePipeTransformServiceSpy,
        },
        {
          provide: DateAdapter,
          useValue: { setLocale: mockDateAdapterSpy },
        },

        { provide: MAT_DATE_LOCALE, useValue: "fr" },
        {
          provide: MatDialog,
          useValue: mockMatDialog,
        },
        { provide: CdkStepper, useValue: {} },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(MoloMoloBeneficiaryFormsComponent);
    component = fixture.componentInstance;

    mockDatePipeTransformService = TestBed.inject(
      DatePipeTransformService,
    ) as jasmine.SpyObj<DatePipeTransformService>;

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
          createOneBeneficiaryGroup(),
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
          createOneBeneficiaryGroup(),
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

  it('should set locale to "fr" and call setLocale', () => {
    const dateAdapter = TestBed.inject(DateAdapter);
    expect(component._locale).toBe("fr");
    expect(dateAdapter.setLocale).toHaveBeenCalledWith("fr");
  });

  it('should set isOtherToSpecify to true and update form control when value is "OTHER"', () => {
    component.onSelectedBeneficiaryType("OTHER");

    expect(component.isOtherToSpecify).toBeTrue();
    const value = component.subscriptionMoloMoloForms.get(
      "beneficiaryForms.beneficiaryType",
    )?.value;
    expect(value).toBe("OTHER");
  });

  it('should set isOtherToSpecify to false and update form control when value is "FAMILY"', () => {
    component.onSelectedBeneficiaryType("LEGALOWNERS");

    expect(component.isOtherToSpecify).toBeFalse();
    const value = component.subscriptionMoloMoloForms.get(
      "beneficiaryForms.beneficiaryType",
    )?.value;
    expect(value).toBe("LEGALOWNERS");
  });

  it("should render two mat-chip elements", () => {
    const chips = fixture.debugElement.queryAll(By.css("mat-chip"));
    expect(chips.length).toBe(2);
  });

  it('should call onSelectedBeneficiaryType with "LEGALOWNERS" when first chip clicked', () => {
    spyOn(component, "onSelectedBeneficiaryType");
    const chip = fixture.debugElement.queryAll(By.css("mat-chip"))[0];
    chip.triggerEventHandler("click", null);
    expect(component.onSelectedBeneficiaryType).toHaveBeenCalledWith(
      "LEGALOWNERS",
    );
  });

  it('should call onSelectedBeneficiaryType with "OTHER" when second chip clicked', () => {
    spyOn(component, "onSelectedBeneficiaryType");
    const chip = fixture.debugElement.queryAll(By.css("mat-chip"))[1];
    chip.triggerEventHandler("click", null);
    expect(component.onSelectedBeneficiaryType).toHaveBeenCalledWith("OTHER");
  });

  it("should set selectedType correctly on method call", () => {
    component.onSelectedBeneficiaryType("OTHER");
    expect(component.isOtherToSpecify).toBe(true);
  });

  it("should call handleBeneficiariesArrayData and set isEnabledToAddBeneficiary to true", () => {
    const mockData = {
      name: "John Doe",
      birthdateBeneficiary: new Date(1990, 0, 1),
    } as any;

    spyOn(component, "handleBeneficiariesArrayData");
    component.onSubmitbeneficiaryForms(mockData);
    expect(component.handleBeneficiariesArrayData).toHaveBeenCalledWith(
      mockData,
    );
    expect(component.isEnabledToAddBeneficiary).toBeTrue();
  });

  it("should format date and update beneficiaries array", () => {
    const mockDate = new Date(1990, 0, 1);
    const formattedDate = "1990-01-01"; // Assume this is the expected format
    const mockData = {
      name: "Jane Doe",
      birthdateBeneficiary: mockDate,
    } as any;

    spyOn(component, "editBeneficiaryFormData");
    mockDatePipeTransformService.dateTransfom.and.returnValue(formattedDate);

    component.handleBeneficiariesArrayData(mockData);

    expect(component.beneficiaries.length).toBe(1);
    expect(component.beneficiaries[0].birthdateBeneficiary).toBe(formattedDate);
    expect(component.editBeneficiaryFormData).toHaveBeenCalled();
  });

  it("should not update if beneficiary is null", () => {
    spyOn(component, "editBeneficiaryFormData");
    component.handleBeneficiariesArrayData(null as any);
    expect(component.beneficiaries).toBeUndefined();
    expect(component.editBeneficiaryFormData).not.toHaveBeenCalled();
  });
});
