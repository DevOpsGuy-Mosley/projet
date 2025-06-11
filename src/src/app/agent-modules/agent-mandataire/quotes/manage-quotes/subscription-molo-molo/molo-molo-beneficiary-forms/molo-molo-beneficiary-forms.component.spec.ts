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
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { FILES } from "&app/@shares/constants";
import {
  BeneficiaryFormGroup,
  PaymentMethod,
} from "&app/agent-modules/models/molo-molo.module";
import { CdkStepper } from "@angular/cdk/stepper";
import { MatStepperModule } from "@angular/material/stepper";

const createOneBeneficiaryGroup = (): BeneficiaryFormGroup => {
  return new FormBuilder().group({
    firstnameBeneficiary: [""],
    lastnameBeneficiary: [""],
    birthdateBeneficiary: [""],
    idCardTypeBeneficiary: [""],
    idNumberBeneficiary: [""],
    phoneBeneficiary: [""],
    relationship: [""],
    percentage: [0],
    uploadIdDocumentBeneficiary: [FILES],
  });
};

describe("MoloMoloBeneficiaryFormsComponent", () => {
  let component: MoloMoloBeneficiaryFormsComponent;
  let fixture: ComponentFixture<MoloMoloBeneficiaryFormsComponent>;
  // let mockDatePipeTransformService: jasmine.SpyObj<DatePipeTransformService>;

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

    // mockDatePipeTransformService = TestBed.inject(
    //   DatePipeTransformService,
    // ) as jasmine.SpyObj<DatePipeTransformService>;

    component.subscriptionMoloMoloForms = new FormGroup({
      emailExistForm: new FormBuilder().group({
        email: ["", [Validators.required, Validators.email]],
      }),
      moloMoloInsuredForms: new FormBuilder().group({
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
});
