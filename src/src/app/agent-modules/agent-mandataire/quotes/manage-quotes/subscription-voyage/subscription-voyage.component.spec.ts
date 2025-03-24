import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SubscriptionVoyageComponent } from "./subscription-voyage.component";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
} from "@ngx-translate/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { FormsSommaryComponent } from "./forms-sommary/forms-sommary.component";
import { MatStepperModule } from "@angular/material/stepper";
import { TravelInfosFormsComponent } from "./travel-infos-forms/travel-infos-forms.component";
import { QuoteMngquoteBuyAgentinfoComponent } from "../quote-mngquote-buy-agentinfo/quote-mngquote-buy-agentinfo.component";
import { ContractInfosComponent } from "./contract-infos/contract-infos.component";
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from "@angular/material/dialog";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { CustomDateAdapter } from "&app/@shares/mocks/CustomDateAdapterL";
import {
  MAT_DATE_FORMATS,
  DateAdapter,
  MAT_DATE_LOCALE,
  MatNativeDateModule,
} from "@angular/material/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { PaymentFormsComponent } from "./payment-forms/payment-forms.component";
import { MatRadioModule } from "@angular/material/radio";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatToolbarModule } from "@angular/material/toolbar";
import { HttpClientModule } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { ActivatedRoute } from "@angular/router";
import { of } from "rxjs";
import { PaymentContext } from "&app/@core/utils/payment-context";
import { FILES } from "&app/@shares/constants";

describe("SubscriptionVoyageComponent", () => {
  let component: SubscriptionVoyageComponent;
  let fixture: ComponentFixture<SubscriptionVoyageComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        SubscriptionVoyageComponent,
        FormsSommaryComponent,
        ContractInfosComponent,
        TravelInfosFormsComponent,
        QuoteMngquoteBuyAgentinfoComponent,
        PaymentFormsComponent,
      ],
      imports: [
        ReactiveFormsModule,
        MatStepperModule,
        NoopAnimationsModule,
        MatRadioModule,
        MatExpansionModule,
        MatToolbarModule,
        MatFormFieldModule,
        MatInputModule,
        MatCheckboxModule,
        MatDatepickerModule,
        MatSelectModule,
        MatDialogModule,
        HttpClientModule,
        MatNativeDateModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
      providers: [
        FormBuilder,
        DatePipe,
        PaymentContext,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        {
          provide: MAT_DATE_FORMATS, // Provide MAT_DATE_FORMATS
          useValue: {
            parse: {
              dateInput: "DD/MM/YYYY", // Define the date input format
            },
            display: {
              dateInput: "DD/MM/YYYY",
              monthYearLabel: "MMM YYYY",
              dateA11yLabel: "LL",
              monthYearA11yLabel: "MMMM YYYY",
            },
          },
        },
        { provide: DateAdapter, useClass: CustomDateAdapter },
        { provide: MAT_DATE_LOCALE, useValue: "fr" },
        {
          provide: ActivatedRoute, // Mock ActivatedRoute
          useValue: {
            params: of({ id: "123" }), // Mock route parameters
            queryParams: of({ query: "test" }), // Mock query parameters
          },
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SubscriptionVoyageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    // Initialize the form

    component.subscriptionSteperForms = new FormBuilder().group({
      agentInfoForms: new FormBuilder().group({
        agentcode: ["AGENT123"],
      }),

      travelerInformationForms: new FormBuilder().group({
        passportNumber: ["", Validators.required],
        contact: ["", Validators.required],
        postalAddress: ["", Validators.required],
        iddocumentNameRecto: [FILES],
        nationalite: [""],
        email: [""],
        lastname: [""],
        firstname: [""],
        profession: [""],
        gender: [""],
        dob: [""],
        birthplace: [""],
      }),

      contractInfoForms: new FormBuilder().group({
        departureDate: [""],
        arrivalDate: [""],
        expirationDate: [""],
        primeTTC: [0],
        typeDestination: [""],

        destination: [],
        periodValidity: [],
        commercialDuration: [""],
        ceilingGuaranteesCfa: [""],
        ceilingGarantiesEuro: [""],
      }),

      formsSummary: new FormBuilder().group({
        effectiveDate: [new Date(), Validators.required],
        agentcode: [""],
        passportNumber: [""],
        contact: [""],
        postalAddress: [""],
        iddocumentNameRecto: [null],

        departureDate: [""],
        arrivalDate: [""],
        expirationDate: [""],
        primeTTC: [0],
        typeDestination: [""],
        dob: [""],
        destination: [],
        periodValidity: [],
        commercialDuration: [""],
        ceilingGuaranteesCfa: [""],
        ceilingGarantiesEuro: [""],
        nationalite: ["", Validators.required],
        lastname: [""],
        firstname: [""],
        profession: [""],
        email: [""],
        gender: [""],
        birthplace: [""],
        beneficiaries: [""],
        accptFormControl: ["", Validators.required],
        chkAcceptCorrectInfo: ["", Validators.required],
        sign: ["", Validators.required],
      }),

      paySummaryForms: new FormBuilder().group({
        productName: ["", Validators.required],
        amount: [0, [Validators.required]],
        operatorFee: [0],
        totalAmount: [0, [Validators.required]],
        agencyCode: ["", Validators.required],
        reciptId: [""],
        datePaymnt: [new Date(), Validators.required],
        paymentMethod: ["", Validators.required],
        phnPhoneNo: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
      }),
    });
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
