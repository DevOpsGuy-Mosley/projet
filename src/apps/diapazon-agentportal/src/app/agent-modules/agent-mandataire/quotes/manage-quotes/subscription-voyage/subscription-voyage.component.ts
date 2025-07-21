import { CommonToasterService } from "&app/@core/services/toaster/common-toaster.service";
import { PATH_QUOTES, TranslationService } from "&app/@core/utils";
import { dateComparisonWithoutTime } from "&app/@core/utils/dateComparisonWithoutTime";
import { fileValidator } from "&app/@core/utils/forms-validations/fileValidator";
import { FILES, PAYMENT_METHODS } from "&app/@shares/constants";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import {
  CustomerDS,
  CustomerReq,
  CustomerResp,
  ProductName,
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
    private commonToasterService: CommonToasterService,
  ) {
    this.handlesubscriptionSteperFormsForms();
  }

  ngOnInit() {
    this.getQueryParams();
    this.translationService.handleTranslation();

    this.getCustomerDetail();
  }

  getQueryParams() {
    this.quoteSelectedId = this.route.snapshot?.paramMap.get("quoteId") ?? "";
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

  public viewVoyageQuote(viewVoyageQuoteReq: ViewLifeQuotesReq): void {
    this.basicLoaderService.handleBundleLoading(true);

    this.azVoyageService
      .viewVoyageQuote(viewVoyageQuoteReq)
      .pipe(takeUntil(this.unsubscribe), take(1))
      .subscribe({
        next: (data: ViewVoyageQuoteResp) => this.handleSuccess(data),
        error: () => this.handleError(),
      });
  }

  private handleSuccess(data: ViewVoyageQuoteResp): void {
    this.basicLoaderService.handleBundleLoading(false);
    this.viewVoyageQuoteResp = data;

    const isInvalidDepart = this.validateDepartureDate(
      data?.saveQuoteReqObj?.dateDepart ?? "",
    );
    if (isInvalidDepart) {
      this.handleInvalidDepartureDate();
      return;
    }

    this.formInitialization();
  }

  private handleError(): void {
    this.basicLoaderService.handleBundleLoading(false);
    this.router.navigate([PATH_QUOTES.manageQuotes]);
  }

  private validateDepartureDate(dateDepart: string | undefined): boolean {
    const departureDate = this.parseDate(dateDepart);
    return this.isValidToSubscription(departureDate);
  }

  private parseDate(dateDepart: string | undefined): Date {
    if (!dateDepart) {
      return new Date(); // Default to the current date if no date is provided
    }

    const [day, month, year] = dateDepart.split("/").map(Number);
    return new Date(year, month - 1, day); // Month is 0-based
  }

  isValidToSubscription(departuDate: Date): boolean {
    const isValide = dateComparisonWithoutTime(
      new Date(),
      new Date(departuDate),
    );

    return isValide;
  }

  private handleInvalidDepartureDate(): void {
    this.commonToasterService.showToast({
      messageKey: "expired_warning_message",
      title: `Erreur`,
      type: "warning",
    });
    this.router.navigate([PATH_QUOTES.manageQuotes]);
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
      firstname: ` ${this.customerdetails?.firstName ?? this.customerdetails?.firstname}`,
      lastname: `${this.customerdetails?.lastName ?? this.customerdetails?.lastname}`,
      dob: this.customerdetails?.dob ?? "",
      passportNumber: "",
      contact: this.customerdetails?.phoneNumber ?? "",
      postalAddress: this.customerdetails?.postalAddress ?? "",
      iddocumentNameRecto: FILES,
      email: this.customerdetails?.emailId ?? "",
      profession: this.customerdetails?.profession ?? "",
      nationalite: "",
      gender: this.customerdetails?.gender ?? "",
      birthplace: this.customerdetails?.birthplace ?? "",
    });

    this.contractInfoFormsDefaultData =
      this.subscriptionSteperForms?.get("contractInfoForms").value;
  }

  handleSummaryForms() {
    const saveQuoteReqObj = this.viewVoyageQuoteResp?.saveQuoteReqObj;
    const dateString = saveQuoteReqObj?.dateDepart;

    // eslint-disable-next-line no-unsafe-optional-chaining
    const [day, month, year] = dateString?.split("/")?.map(Number);
    const effectiveDate = new Date(year, month - 1, day); // JS months are 0-based

    this.subscriptionSteperForms?.get("formsSummary")?.patchValue({
      ...this.subscriptionSteperForms?.get("contractInfoForms").value,
      ...this.subscriptionSteperForms?.get("agentInfoForms").value,
      ...this.subscriptionSteperForms?.get("travelerInformationForms").value,
      effectiveDate: effectiveDate,
      accptFormControl: "",
      chkAcceptCorrectInfo: "",
      sign: "",
      beneficiaries: "",
      iddocumentNameRecto: this.subscriptionSteperForms
        ?.get("travelerInformationForms")
        ?.get("iddocumentNameRecto")?.value.name,
    });
  }

  handlePaySummaryForms() {
    if (!this.viewVoyageQuoteResp?.saveQuoteReqObj) {
      console.error("saveQuoteReqObj is undefined");
      return;
    }

    const saveQuoteReqObj = this.viewVoyageQuoteResp.saveQuoteReqObj;
    const agentCode =
      this.subscriptionSteperForms?.get("agentInfoForms")?.value?.agentcode ||
      "";

    const paySummaryData = {
      productName: ProductName.AZ_ASSUR_VOYAGE,
      amount: saveQuoteReqObj.primeTTC,
      operatorFee: 0,
      totalAmount: saveQuoteReqObj.primeTTC,
      agencyCode: agentCode,
      reciptId: "",
      datePaymnt: new Date(),
      paymentMethod: PAYMENT_METHODS[0]?.value || "",
      phnPhoneNo: "",
    };

    this.subscriptionSteperForms
      ?.get("paySummaryForms")
      ?.patchValue(paySummaryData);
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
        iddocumentNameRecto: [FILES, [Validators.required, fileValidator]],
        nationalite: [""],
        email: [""],
        lastname: [""],
        firstname: [""],
        profession: [""],
        gender: [""],
        dob: [""],
        birthplace: [""],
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
        nationalite: [""],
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
