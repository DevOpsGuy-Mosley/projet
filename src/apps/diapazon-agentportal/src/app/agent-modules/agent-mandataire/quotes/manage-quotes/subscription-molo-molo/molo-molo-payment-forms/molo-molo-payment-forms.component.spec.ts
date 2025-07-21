import { ComponentFixture, TestBed } from "@angular/core/testing";

import { MoloMoloPaymentFormsComponent } from "./molo-molo-payment-forms.component";
import { PaymentContext } from "&app/@core/utils/payment-context";
import { MoloMoloService } from "&app/agent-modules/services/molo-molo/molo-molo.service";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";
import { EncryptionService } from "&app/@core/services/encryption/encryption.service";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";
import { CdkStepper } from "@angular/cdk/stepper";
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { FILES } from "&app/@shares/constants";
import {
  BeneficiaryFormGroup,
  Gender,
  PaymentMethod,
  RelationshipCode,
} from "&app/agent-modules/models/molo-molo.module";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";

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

describe("MoloMoloPaymentFormsComponent", () => {
  let component: MoloMoloPaymentFormsComponent;
  let fixture: ComponentFixture<MoloMoloPaymentFormsComponent>;

  beforeEach(async () => {
    const paymentContextSpy = jasmine.createSpyObj("PaymentContext", [
      "setPaymentStrategy",
      " processPayment",
    ]);

    await TestBed.configureTestingModule({
      imports: [
        MoloMoloPaymentFormsComponent,
        ReactiveFormsModule,
        MatFormFieldModule,
        BrowserAnimationsModule,
        MatInputModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
      providers: [
        { provide: PaymentContext, useValue: paymentContextSpy },
        { provide: MoloMoloService, useValue: {} },
        { provide: DialogService, useValue: {} },
        { provide: EncryptionService, useValue: {} },
        { provide: BasicLoaderService, useValue: {} },
        { provide: QuoteBuyServiceService, useValue: {} },
        { provide: CdkStepper, useValue: {} },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(MoloMoloPaymentFormsComponent);
    component = fixture.componentInstance;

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
});
