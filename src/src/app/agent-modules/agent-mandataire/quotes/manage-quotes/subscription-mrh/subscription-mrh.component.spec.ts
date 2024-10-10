import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SubscriptionMrhComponent } from "./subscription-mrh.component";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { NO_ERRORS_SCHEMA } from "@angular/core";
import { MatStepperModule } from "@angular/material/stepper";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { QuoteMngquoteBuyAgentinfoComponent } from "../quote-mngquote-buy-agentinfo/quote-mngquote-buy-agentinfo.component";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";

describe("SubscriptionMrhComponent", () => {
  let component: SubscriptionMrhComponent;
  let fixture: ComponentFixture<SubscriptionMrhComponent>;
  let formBuilder: FormBuilder;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        SubscriptionMrhComponent,
        QuoteMngquoteBuyAgentinfoComponent,
      ],
      imports: [
        ReactiveFormsModule,
        MatStepperModule,
        BrowserAnimationsModule,
        TranslateModule.forRoot(),
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SubscriptionMrhComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);
    translateService = TestBed.inject(TranslateService);

    component.subscriptionSteperForms = formBuilder.group({
      agentInfoForms: formBuilder.group({
        agentcode: ["", Validators.required],
      }),

      insuredInformationForms: formBuilder.group({
        title: ["", Validators.required],
        fullName: ["", Validators.required],
        phone: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
        email: ["", [Validators.required, Validators.email]],
        birthOfDate: ["", Validators.required],
        commune: ["", Validators.required],
        exactLocation: ["", Validators.required],
        partType: ["", Validators.required],
        partNo: ["", Validators.required],
        rectoPart: ["", Validators.required],
        backPart: ["", Validators.required],
      }),

      // contractInfoForms: formBuilder.group({
      //   startDate: [""],
      //   returnDate: [""],
      //   expirationDate: [""],
      //   contLength: [""],
      //   full_name: [""],
      //   dob: [],
      //   destination: [],
      //   telephoneNo: [],
      //   postalAddress: [""],
      //   passportNo: [""],
      //   premiumPayable: [""],
      // }),

      // formsSummary: formBuilder.group({
      //   effectiveDate: ["", Validators.required],
      //   agentcode: [""],
      //   passportNumber: [""],
      //   contact: [""],
      //   postalAddress: [""],
      //   iddocumentNameRecto: [""],
      //   startDate: [""],
      //   returnDate: [""],
      //   expirationDate: [""],
      //   contLength: [""],
      //   full_name: [""],
      //   dob: [],
      //   destination: [],
      //   telephoneNo: [],
      //   passportNo: [""],
      //   premiumPayable: [""],
      //   beneficiaries: [""],
      //   accptFormControl: ["", Validators.required],
      //   chkAcceptCorrectInfo: ["", Validators.required],
      //   sign: ["", Validators.required],
      // }),

      // paySummaryForms: formBuilder.group({
      //   productName: ["", Validators.required],
      //   amount: ["", [Validators.required]],
      //   operatorFee: [""],
      //   totalAmount: ["", [Validators.required]],
      //   agencyCode: ["", Validators.required],
      //   reciptId: [""],
      //   datePaymnt: ["", Validators.required],
      //   paymentMethod: ["", Validators.required],
      //   phnPhoneNo: [
      //     "",
      //     [
      //       Validators.required,
      //       Validators.pattern("^[0-9]*$"),
      //       Validators.minLength(10),
      //       Validators.maxLength(10),
      //     ],
      //   ],
      // }),
    });

    translateService.setTranslation("fr", {
      agnt_inf: "Informations sur l'agent",
      insurer_info: "Infos Assureur",
    });

    // Use the default language
    translateService.use("fr");

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should render the stepper and form group", () => {
    const stepper = fixture.nativeElement.querySelector(
      ".mat-horizontal-stepper",
    );
    expect(stepper).toBeTruthy();

    const formElement = fixture.nativeElement.querySelector(
      "#subscription-mrh-steper-forms",
    );
    expect(formElement).toBeTruthy();
  });
});
