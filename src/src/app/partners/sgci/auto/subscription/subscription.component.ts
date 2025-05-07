import { Component, OnInit, ViewChild } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { MatStepper, MatStepperModule } from "@angular/material/stepper";
import { TranslateModule } from "@ngx-translate/core";
import { PartnerInfosComponent } from "./partner-infos/partner-infos.component";
import { VehiculeInformationComponent } from "./vehicule-information/vehicule-information.component";
import {
  AutoSubscriptionFormsSteperForms,
  SGCIAutoQuote,
  SGCIViewAutoQuoteRep,
} from "../../modules/auto.modules";
import { DriverInformationComponent } from "./driver-information/driver-information.component";
import { FormsSummaryComponent } from "./forms-summary/forms-summary.component";
import { DatePipe } from "@angular/common";
import { MakePaymentFormsComponent } from "./make-payment-forms/make-payment-forms.component";
import { PaymentFormsComponent } from "./payment-forms/payment-forms.component";
import { PaymentSycapayFormsComponent } from "./payment-sycapay-forms/payment-sycapay-forms.component";
import { AutoService } from "../../services/auto/auto.service";
import { Subject, take, takeUntil } from "rxjs";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { ActivatedRoute, Router } from "@angular/router";
import { FILES } from "&app/@shares/constants";

@Component({
  selector: "app-subscription",
  standalone: true,
  imports: [
    MatStepperModule,
    TranslateModule,
    ReactiveFormsModule,

    PartnerInfosComponent,
    VehiculeInformationComponent,
    DriverInformationComponent,
    FormsSummaryComponent,
    MakePaymentFormsComponent,
    PaymentFormsComponent,
    PaymentSycapayFormsComponent,
  ],
  templateUrl: "./subscription.component.html",
  styleUrl: "./subscription.component.scss",
})
export class SubscriptionComponent implements OnInit {
  autoSubscriptionForms: FormGroup<AutoSubscriptionFormsSteperForms>;
  @ViewChild("stepper") myStepper: MatStepper;

  private unsubscribe: Subject<unknown> = new Subject<unknown>();
  quoteId: string;
  customerId: string;
  viewAutoQuoteResp: SGCIAutoQuote;
  viewAutoQuoteRep: SGCIViewAutoQuoteRep = {
    quoteid: "",
    customerid: "",
  };
  constructor(
    private fb: FormBuilder,
    private datepipe: DatePipe,
    private autoService: AutoService,
    private basicLoaderService: BasicLoaderService,
    private route: ActivatedRoute,
    private router: Router,
  ) {
    this.handleQuoteAutoForms();
  }

  ngOnInit(): void {
    this.getQueryParams();
  }

  getQueryParams() {
    this.quoteId = this.route.snapshot.paramMap.get("quoteId");
    this.customerId = this.route.snapshot.queryParamMap.get("customerId");

    if (this.quoteId) {
      this.viewAutoQuoteRep.quoteid = this.quoteId;

      this.viewAutoQuoteRep.customerid = this.customerId ?? "";
      this.viewAutoQuote();
    }
  }

  stepperIndexChange(event: number) {
    setTimeout(() => {
      this.myStepper.selectedIndex = event;
    }, 1);
  }

  viewAutoQuote() {
    this.basicLoaderService.handleBundleLoading(true);
    this.autoService
      .postSGCIViewAutoQuote(this.viewAutoQuoteRep)
      .pipe(take(1), takeUntil(this.unsubscribe))
      .subscribe({
        next: (data) => {
          this.basicLoaderService.handleBundleLoading(false);
          this.viewAutoQuoteResp = data;
          this.handleInitialeFormsData();
        },
        error: () => {
          this.basicLoaderService.handleBundleLoading(false);
        },
      });
  }

  handleInitialeFormsData() {
    const underwriterMotorObjOffer =
      this.viewAutoQuoteResp.underwriterMotorObj.offer;
    const partnerClient = this.viewAutoQuoteResp.partnerClient;

    this.autoSubscriptionForms.get("partnerInfoForms")?.patchValue({
      codePartner: this.viewAutoQuoteResp?.partnerCode ?? "",
      namePartner: this.viewAutoQuoteResp?.partnerName ?? "",
    });

    this.autoSubscriptionForms.get("paymentBySycapayForms")?.patchValue({
      offername: "Assurance Automobile",
      amt: underwriterMotorObjOffer.newFormules[0].premiumTotalPayer,
      memfee: 0,
      totamt: underwriterMotorObjOffer.newFormules[0].premiumTotalPayer,
      reeciptid: "",
      paymentDate: new Date(),
      paymentmethod: "MP002",
      phoneNo: partnerClient?.phone ?? "",
    });
  }

  handleUpdateSummaryForms() {
    const { partnerInfoForms, vehicleInfoForms, driverInfoForms } =
      this.autoSubscriptionForms.value;

    const dateno: string = driverInfoForms?.dateObtained;
    const dateObtained = this.datepipe.transform(dateno, "yyyy-MM-dd") || "";

    this.autoSubscriptionForms.get("formsSummary")?.patchValue({
      codePartner: partnerInfoForms?.codePartner ?? "",
      namePartner: partnerInfoForms?.namePartner ?? "",
      make: vehicleInfoForms?.make ?? "",
      model: vehicleInfoForms?.model ?? "",
      registrationNo: vehicleInfoForms?.registrationNo ?? "",
      chassisNo: vehicleInfoForms?.chassisNo ?? "",
      uploadDrivingLicence: driverInfoForms?.uploadDrivingLicence ?? "",
      drivingLicenceNo: driverInfoForms?.drivingLicenceNo ?? "",
      drivingLicenceCategory: driverInfoForms?.drivingLicenceCategory ?? "",
      isUsualdriver: driverInfoForms?.isUsualdriver ?? true,
      address: driverInfoForms?.address ?? "",
      dateObtained: dateObtained ?? "",
      obtainedPlace: driverInfoForms?.obtainedPlace ?? "",
      uploadIdentityCard: driverInfoForms?.uploadDrivingLicence ?? "",
      drivingTitle: driverInfoForms?.drivingTitle ?? "",
      firstname: driverInfoForms?.firstname ?? "",
      lastname: driverInfoForms?.lastname ?? "",
      contact: driverInfoForms?.contact ?? "",
      sign: "",
      acceptExactInfos: false,
      acceptGeneralInfo: false,
      effectiveDate: new Date(),
    });
  }

  onBackToLandingPage() {
    this.router.navigate(["/Partners/SGCI/Auto/Quote"]);
  }

  handleQuoteAutoForms() {
    this.autoSubscriptionForms = this.fb.group({
      partnerInfoForms: this.fb.group({
        codePartner: ["XXXXX", Validators.required],
        namePartner: ["SGCI", Validators.required],
      }),

      vehicleInfoForms: this.fb.group({
        make: ["", Validators.required],
        model: [""],
        registrationNo: ["", Validators.required],
        chassisNo: ["", Validators.required],
        vehicleRegistrationDoc: [FILES],
      }),
      driverInfoForms: this.fb.group({
        uploadDrivingLicence: [""],
        drivingLicenceNo: ["", Validators.required],
        drivingLicenceCategory: ["", Validators.required],
        isUsualdriver: [true, Validators.required],
        address: [""],
        city: [""],
        dateObtained: ["", Validators.required],
        obtainedPlace: ["", Validators.required],
        uploadIdentityCard: ["", Validators.required],
        drivingTitle: [""],
        firstname: [""],
        lastname: [""],
        contact: [""],
      }),
      formsSummary: this.fb.group({
        codePartner: [],
        namePartner: [],
        make: [""],
        model: [""],
        registrationNo: [""],
        chassisNo: [""],
        uploadDrivingLicence: [""],
        drivingLicenceNo: [""],
        drivingLicenceCategory: [""],
        isUsualdriver: [true],
        address: [""],
        dateObtained: [""],
        obtainedPlace: [""],
        uploadIdentityCard: [""],
        drivingTitle: [""],
        firstname: [""],
        lastname: [""],
        contact: [""],
        sign: [""],
        acceptExactInfos: [false, Validators.required],
        acceptGeneralInfo: [false, Validators.required],
        effectiveDate: [new Date(), Validators.required],
      }),
      makePaymentForms: this.fb.group({
        productName: ["Yao Erick", Validators.required],
        amountPayable: ["160000", Validators.required],
        paymentMethod: ["", Validators.required],
      }),
      paymentForms: this.fb.group({
        holdersName: ["", Validators.required],
        cardNumber: ["", Validators.required],
        expirationMonth: ["", Validators.required],
        expirationYear: ["", Validators.required],
        securityCode: ["", Validators.required],
        totalAmount: [28000, Validators.required],
      }),
      paymentBySycapayForms: this.fb.group({
        offername: ["", Validators.required],
        amt: [0],
        memfee: [0],
        totamt: [0, Validators.required],

        reeciptid: [""],
        paymentDate: [new Date(), Validators.required],
        paymentmethod: ["MP002", Validators.required],
        phoneNo: [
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
  }
}
