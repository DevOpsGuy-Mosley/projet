import { PATH_QUOTES, TranslationService } from "&app/@core/utils";
import { PAYMENT_METHODS } from "&app/@shares/constants";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import {
  CustomerDS,
  CustomerReq,
  CustomerResp,
  ViewLifeQuotesReq,
} from "&app/agent-modules/models";
import {
  ViewVoyageQuoteResp,
  VoyageContractInfos,
  VoyageSubscriptionSteperForms,
} from "&app/agent-modules/models/azVoyage.module";
import { AzVoyageService } from "&app/agent-modules/services/az-voyage/az-voyage.service";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { Component, OnInit, ViewChild } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatStepper } from "@angular/material/stepper";
import { ActivatedRoute, Router } from "@angular/router";
import { Subject, take, takeUntil } from "rxjs";

@Component({
  selector: "app-subscription-voyage",
  templateUrl: "./subscription-voyage.component.html",
  styleUrls: ["./subscription-voyage.component.scss"],
})
export class SubscriptionVoyageComponent implements OnInit {
  private unsubscribe: Subject<unknown> = new Subject<unknown>();

  @ViewChild("stepper") myStepper: MatStepper;
  selectedIndex = 0;
  subscriptionSteperForms: FormGroup<VoyageSubscriptionSteperForms>;

  customerReq: CustomerReq = { customerId: 0 };
  customerResp: CustomerResp;
  customerdetails: CustomerDS;

  viewVoyageQuoteResp: ViewVoyageQuoteResp;
  contractInfoFormsDefaultData: VoyageContractInfos;

  quoteSelectedId = "";
  customerId = "";
  productCode = "";

  constructor(
    private translationService: TranslationService,
    private fb: FormBuilder,
    private basicLoaderService: BasicLoaderService,
    private customerservice: CustomerServiceService,
    private azVoyageService: AzVoyageService,
    private router: Router,
    private route: ActivatedRoute,
  ) {
    this.handlesubscriptionSteperFormsForms();
  }

  ngOnInit() {
    this.getQueryParams();
    this.translationService.handleTranslation();

    this.getCustomerDetail();
  }

  getQueryParams() {
    this.quoteSelectedId = this.route.snapshot.paramMap.get("quoteId") ?? "";

    this.route.queryParams.subscribe((params) => {
      this.customerId = params.customerId;
      this.productCode = params.productCode;
      this.customerReq.customerId = Number(this.customerId);
    });
  }

  getCustomerDetail() {
    this.basicLoaderService.handleBundleLoading(true);
    this.customerservice
      .getCustomerDetails(this.customerReq)
      .pipe(take(1), takeUntil(this.unsubscribe))
      .subscribe({
        next: (data: CustomerResp) => {
          if (data.apistatus) {
            this.customerResp = data;
            this.customerdetails = this.customerResp.customerdetails;
            const viewVoyageQuoteReq = {
              customerEmail: this.customerdetails.emailId,
              customerid: this.customerId,
              quoteid: this.quoteSelectedId,
            };

            this.viewVoyageQuote(viewVoyageQuoteReq);
          }
        },
        error: () => {
          this.router.navigate([PATH_QUOTES.manageQuotes]);
          this.basicLoaderService.handleBundleLoading(false);
        },
      });
  }

  viewVoyageQuote(viewVoyageQuoteReq: ViewLifeQuotesReq) {
    this.azVoyageService
      .viewVoyageQuote(viewVoyageQuoteReq)
      .pipe(take(1), takeUntil(this.unsubscribe))
      .subscribe({
        next: (data) => {
          this.basicLoaderService.handleBundleLoading(false);
          this.viewVoyageQuoteResp = data;
          console.log("viewVoyageQuoteResp", this.viewVoyageQuoteResp);
          this.formInitialization();
        },
        error: () => {
          this.router.navigate([PATH_QUOTES.manageQuotes]);
          this.basicLoaderService.handleBundleLoading(false);
        },
      });
  }

  formInitialization() {
    const saveQuoteReqObj = this.viewVoyageQuoteResp?.saveQuoteReqObj;
    this.subscriptionSteperForms?.get("contractInfoForms")?.patchValue({
      departureDate: saveQuoteReqObj?.dateDepart,
      arrivalDate: saveQuoteReqObj?.dateArrive,
      expirationDate: saveQuoteReqObj?.dateExpiration,
      primeTTC: saveQuoteReqObj?.primeTTC,
      typeDestination: saveQuoteReqObj?.typeDestination ?? "",
      destination: saveQuoteReqObj?.destination,
      periodValidity: saveQuoteReqObj?.periodeValidite,
      commercialDuration: saveQuoteReqObj?.dureeCommerciale,
      ceilingGuaranteesCfa: saveQuoteReqObj?.plafondGarantiesCfa,
      ceilingGarantiesEuro: saveQuoteReqObj?.plafondGarantiesEuro,
    });

    this.subscriptionSteperForms?.get("travelerInformationForms")?.patchValue({
      fullname: `${this.customerdetails?.lastName ?? this.customerdetails?.lastname} ${this.customerdetails?.lastName ?? this.customerdetails?.lastname}`,
      dob: this.customerdetails?.dob,
      passportNumber: "",
      contact: this.customerdetails?.phoneNumber,
      postalAddress: this.customerdetails?.postalAddress ?? "",
      iddocumentNameRecto: "",
    });

    this.contractInfoFormsDefaultData =
      this.subscriptionSteperForms?.get("contractInfoForms").value;
  }

  handleSummaryForms() {
    this.subscriptionSteperForms?.get("formsSummary")?.patchValue({
      ...this.subscriptionSteperForms?.get("contractInfoForms").value,
      ...this.subscriptionSteperForms?.get("agentInfoForms").value,
      ...this.subscriptionSteperForms?.get("travelerInformationForms").value,
      effectiveDate: new Date(),
      accptFormControl: "",
      chkAcceptCorrectInfo: "",
      sign: "",
      beneficiaries: "",
    });
  }

  handlePaySummaryForms() {
    const saveQuoteReqObj = this.viewVoyageQuoteResp.saveQuoteReqObj;
    this.subscriptionSteperForms?.get("paySummaryForms")?.patchValue({
      productName: "Assurance-Voyage",
      amount: saveQuoteReqObj.primeTTC,
      operatorFee: 0,
      totalAmount: saveQuoteReqObj.primeTTC,
      agencyCode:
        this.subscriptionSteperForms?.get("agentInfoForms").value.agentcode,
      reciptId: "",
      datePaymnt: new Date(),
      paymentMethod: PAYMENT_METHODS[0].value,
      phnPhoneNo: "",
    });
    console.log(
      " this.subscriptionSteperForms?.get(paySummaryForms)",
      this.subscriptionSteperForms?.get("paySummaryForms").value,
    );
  }

  handlesubscriptionSteperFormsForms() {
    this.subscriptionSteperForms = this.fb.group({
      agentInfoForms: this.fb.group({
        agentcode: ["", Validators.required],
      }),

      travelerInformationForms: this.fb.group({
        passportNumber: ["", Validators.required],
        contact: ["", Validators.required],
        postalAddress: ["", Validators.required],
        iddocumentNameRecto: ["", Validators.required],
        fullname: [""],
        dob: [""],
      }),

      contractInfoForms: this.fb.group({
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

      formsSummary: this.fb.group({
        effectiveDate: [new Date(), Validators.required],
        agentcode: [""],
        passportNumber: [""],
        contact: [""],
        postalAddress: [""],
        iddocumentNameRecto: [""],

        departureDate: [""],
        arrivalDate: [""],
        expirationDate: [""],
        primeTTC: [0],
        typeDestination: [""],
        dob: [],
        destination: [],
        periodValidity: [],
        commercialDuration: [""],
        ceilingGuaranteesCfa: [""],
        ceilingGarantiesEuro: [""],
        fullname: [""],
        beneficiaries: [""],
        accptFormControl: ["", Validators.required],
        chkAcceptCorrectInfo: ["", Validators.required],
        sign: ["", Validators.required],
      }),

      paySummaryForms: this.fb.group({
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
  }
}
