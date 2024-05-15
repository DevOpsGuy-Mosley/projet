import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { MatStepper } from "@angular/material/stepper";
import { MessageService } from "primeng/api";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import {
  CustomerDS,
  CustomerReq,
  CustomerResp,
  ProductName,
  ViewLifeQuotesReq,
  ViewprotectaQuoteResp,
} from "&app/agent-modules/models";
import { CurrencyPipe, DatePipe } from "@angular/common";
import { PaymentFees } from "&app/agent-modules/models/subscriptionDS";
import { UserService } from "&app/@core/services/user-service";
import { UserModule } from "&app/@shares";
import { ActivatedRoute, Router } from "@angular/router";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { Subject, take, takeUntil } from "rxjs";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { PATH_QUOTES, TranslationService } from "&app/@core/utils";

import { trimValidator } from "&app/@core/utils/trim-validator";
import { formatMount } from "&app/@core/utils/formatMount";
import { PERSONAL_TITLE } from "&app/@shares/constants";

@Component({
  selector: "app-quote-mngquote-buystpr-protecta",
  templateUrl: "./quote-mngquote-buystpr-protecta.component.html",
  styleUrls: ["./quote-mngquote-buystpr-protecta.component.scss"],
  providers: [MessageService],
})
export class QuoteMngquoteBuystprProtectaComponent
  implements OnInit, OnDestroy
{
  private unsubscribe: Subject<unknown> = new Subject<unknown>();
  @ViewChild("stepper") myStepper: MatStepper;
  selectedIndex = 0;
  agentinfo = false;
  checkaccpt = false;
  cancervalue = false;
  benificiaryvalidation = "";
  selectbeneficiary = true;
  cancerheartvalue = false;

  quoteManagerSteperForms: FormGroup;
  customerResp: CustomerResp;
  viewprotectaQuoteResp: ViewprotectaQuoteResp;
  agentDetails: UserModule;
  date: Date;
  productcode = "";
  productcodeToNumber: number;
  quoteSelectedId = "";
  customerId = "";
  customerReq: CustomerReq = { customerId: 0 };
  viewLifeQuotesReq: ViewLifeQuotesReq = {
    quoteid: "",
    customerid: "",
    customerEmail: "",
    agentcode: "",
  };
  customerdetails: CustomerDS;

  constructor(
    private messageService: MessageService,
    private fb: FormBuilder,
    private currencypipe: CurrencyPipe,
    private datepipe: DatePipe,
    private userService: UserService,
    private route: ActivatedRoute,
    private customerservice: CustomerServiceService,
    private quoteservice: QuoteServiceService,
    private basicLoaderService: BasicLoaderService,
    private router: Router,
    private translationService: TranslationService,
  ) {}

  ngOnInit() {
    this.getQueryParams();
    this.handleQuoteProtectaForms();
    this.agentDetails = this.userService.getUserInfos();
    // console.log(" this.agentDetails", this.agentDetails);
    this.date = new Date();
    this.productcode = sessionStorage.getItem("prodtcode") || "";
    this.productcodeToNumber = Number(this.productcode);
    this.getCustomerDetail();
  }

  getQueryParams() {
    this.quoteSelectedId = this.route.snapshot.paramMap.get("quoteId") ?? "";
    this.route.queryParams.subscribe((params) => {
      this.customerId = params.customerId;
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

            const lifeQuoteReq = {
              customerEmail: this.customerdetails.emailId,
              customerid: this.customerId,
              quoteid: this.quoteSelectedId,
            };
            this.viewProtectaQuotes(lifeQuoteReq);
          }
        },
        error: () => {
          this.router.navigate([PATH_QUOTES.manageQuotes]);
          this.basicLoaderService.handleBundleLoading(false);
        },
      });
  }

  viewProtectaQuotes(lifeQuoteReq: ViewLifeQuotesReq) {
    this.quoteservice.viewProtectaQuotes(lifeQuoteReq).subscribe({
      next: (data) => {
        this.basicLoaderService.handleBundleLoading(false);
        this.viewprotectaQuoteResp = data;
        this.defaultFormsValues();
      },
      error: () => {
        this.router.navigate([PATH_QUOTES.manageQuotes]);
        this.basicLoaderService.handleBundleLoading(false);
      },
    });
  }

  defaultFormsValues() {
    const { protectaCalcObjresp } = this.viewprotectaQuoteResp;
    this.quoteManagerSteperForms.get("contractInfoForms")?.patchValue({
      numAnualPremium: formatMount(
        protectaCalcObjresp.lifeQuoteProtectaQouteCalcsobj.prime_annuelle,
      ),
      numGuranteedCapital: formatMount(
        protectaCalcObjresp.lifeQuoteProtectaQouteCalcsobj.capital_garanti,
      ),
    });

    this.quoteManagerSteperForms?.get("personalInfoForms")?.patchValue({
      title: this.customerdetails?.title ?? "",
      lastname: this.customerdetails?.lastName ?? "",
      firstname: this.customerdetails?.firstName ?? "",
    });
  }

  showTopCenter(severity = "success", summary: string, detail: string) {
    this.messageService.add({
      key: "tc",
      severity: severity,
      summary: summary,
      detail: detail,
      life: 3000,
    });
  }

  stepperIndexChange(event: number) {
    setTimeout(() => {
      this.myStepper.selectedIndex = event;
    }, 1);
  }

  Checkaccept(event: boolean) {
    this.checkaccpt = event;
  }

  CancerValueChange(event: boolean) {
    this.cancervalue = event;
  }

  CancerHeartValueChange(event: boolean) {
    this.cancerheartvalue = event;
  }

  BeneficiaryValidation(event: Event) {
    const { target } = event;
    this.benificiaryvalidation = (target as HTMLButtonElement).value;
  }

  SelectBeneficiary(event: boolean) {
    this.selectbeneficiary = event;
  }

  agentInfoValidity(data: boolean) {
    this.agentinfo = data;
  }

  gethandleTranslateMessage(value: string) {
    let tiletTranslate = "";
    this.translationService
      .handleTranslateMessage(value)
      .subscribe((message) => {
        tiletTranslate = message;
      });
    return tiletTranslate;
  }

  handleSumaryInitialValue() {
    const {
      agentInfoForms,
      personalInfoForms,
      contractInfoForms,
      healthDetailsForms,
      beneficiaryInfoForms,
    } = this.quoteManagerSteperForms.value;

    const titleSelected = PERSONAL_TITLE.find(
      (value) => value.value === personalInfoForms.title,
    );
    let tiletTranslate = "";
    this.translationService
      .handleTranslateMessage(titleSelected.label)
      .subscribe((message) => {
        tiletTranslate = message;
      });

    const translateGender = personalInfoForms.gender === "male" ? "ml" : "fml";

    this.quoteManagerSteperForms.get("buySummaryForms")?.patchValue({
      txtAgent: agentInfoForms.agentcode ?? "",
      txtTitle: tiletTranslate,
      txtFirstname: personalInfoForms.firstname,
      txtLastname: personalInfoForms.lastname,
      txtGender: this.gethandleTranslateMessage(translateGender),
      txtIddoc: personalInfoForms.iddoc || "",
      txtDocno: personalInfoForms.docno || "",
      iddocumentNameVerso: personalInfoForms.iddocumentNameVerso.name || "",
      iddocumentNameRecto: personalInfoForms.iddocumentNameVerso.name || "",
      numAnualPremium: this.currencypipe.transform(
        contractInfoForms.numAnualPremium
          .toString()
          .replace(/\D/g, "")
          .replace(/^ +/, ""),
        "CAD",
        "",
        "1.0-0",
        "fr",
      ),
      numGuaranteedCapital: this.currencypipe.transform(
        contractInfoForms.numGuranteedCapital
          .toString()
          .replace(/\D/g, "")
          .replace(/^ +/, ""),
        "CAD",
        "",
        "1.0-0",
        "fr",
      ),
      dateEffective:
        this.datepipe.transform(
          contractInfoForms.ddnEffectiveDate,
          "yyyy-MM-dd",
        ) || "",
      dateDue: contractInfoForms.ddnDueDate ?? "",
      numHeight: healthDetailsForms.numHeight || "",
      numWeight: healthDetailsForms.numWeight || "",
      numBP: healthDetailsForms.numBP || "",
      txtCancer: healthDetailsForms.ddnCancer || "",
      txtHeartDisease: healthDetailsForms.ddnHeartDisease || "",
      txtCommonDisease: healthDetailsForms.ddnCommonDisease || "",
      txtPulmonaryDisease: healthDetailsForms.ddnPulmonryDisease || "",
      txtHiv: healthDetailsForms.ddnHiv || "",
      txtBenf: beneficiaryInfoForms.beneficiary || "",
      txtAccpt: "",
    });
  }

  handleInitialPaySummaryForms() {
    const { contractInfoForms } = this.quoteManagerSteperForms.value;

    const numAnualPremium = contractInfoForms.numAnualPremium.replace(
      /\s/g,
      "",
    );
    const payableamt = Number(numAnualPremium);

    const totalMont = payableamt + PaymentFees.PROTECTA_MEMBERSHIP_FEES;
    console.log(
      "formatMount(contractInfoForms.numAnualPremium)",
      formatMount(contractInfoForms.numAnualPremium),
    );
    console.log(
      " formatMount(PaymentFees.PROTECTA_MEMBERSHIP_FEES)",
      formatMount(PaymentFees.PROTECTA_MEMBERSHIP_FEES),
    );
    console.log("formatMount(totalMont)", formatMount(totalMont));

    this.quoteManagerSteperForms.get("paySummaryForms")?.patchValue({
      numAmount: formatMount(contractInfoForms.numAnualPremium),
      numMembershipFee: formatMount(PaymentFees.PROTECTA_MEMBERSHIP_FEES),
      numTotalAmount: formatMount(totalMont),
      datePaymnt: this.datepipe.transform(this.date, "yyyy-MM-dd") || "",
      txtProductName: ProductName.AZ_ASSURE_PROTECT,
      numOperatorFee: 0,
      txtAgencyCode: this.agentDetails?.codedp,
    });

    console.log("quoteManagerSteperForms", this.quoteManagerSteperForms.value);
    console.log("this.agentDetails?.codedp", this.agentDetails?.codedp);
  }

  handleQuoteProtectaForms() {
    this.quoteManagerSteperForms = this.fb.group({
      agentInfoForms: this.fb.group({
        agentcode: ["", Validators.required],
      }),

      personalInfoForms: this.fb.group({
        title: ["", Validators.required],
        lastname: ["", Validators.required],
        firstname: ["", Validators.required],
        gender: ["", Validators.required],
        iddoc: ["", Validators.required],
        docno: ["", Validators.required],
        iddocumentNameVerso: ["", Validators.required],
        iddocumentNameRecto: ["", Validators.required],
      }),

      contractInfoForms: this.fb.group({
        numAnualPremium: ["", Validators.required],
        numGuranteedCapital: ["", Validators.required],
        ddnEffectiveDate: ["", Validators.required],
        ddnDueDate: [""],
      }),

      healthDetailsForms: this.fb.group({
        numHeight: [
          "",
          [
            Validators.required,
            Validators.minLength(1),
            Validators.maxLength(3),
            Validators.pattern("^[0-9]*$"),
          ],
        ],
        numWeight: [
          "",
          [
            Validators.required,
            Validators.minLength(1),
            Validators.maxLength(3),
            Validators.pattern("^[0-9]*$"),
          ],
        ],
        numBP: ["", Validators.required],
        ddnCancer: ["No", Validators.required],
        ddnHeartDisease: ["No", Validators.required],
        ddnHiv: ["No", Validators.required],
        ddnSelectHeartDisease: ["No"],
        ddnCommonDisease: ["No"],
        commondisease: ["No"],
        ddnPulmonryDisease: ["No"],
        healthResponses: [[]],
      }),

      beneficiaryInfoForms: this.fb.group({
        beneficiary: ["LEGAL", Validators.required],
      }),

      buySummaryForms: this.fb.group({
        txtAgent: [""],
        txtTitle: [""],
        txtFirstname: [""],
        txtLastname: [""],
        txtGender: [""],
        txtIddoc: [""],
        txtDocno: [""],
        iddocumentNameVerso: [""],
        iddocumentNameRecto: [""],
        numAnualPremium: [""],
        numGuaranteedCapital: [""],
        dateEffective: [""],
        dateDue: [""],
        numHeight: [""],
        numWeight: [""],
        numBP: [""],
        txtCancer: [""],
        txtHeartDisease: [""],
        txtCommonDisease: [""],
        txtPulmonaryDisease: [""],
        txtHiv: [""],
        txtBenf: [""],
        txtAccpt: ["", Validators.required],
        sign: [""],
      }),

      paySummaryForms: this.fb.group({
        txtProductName: ["", Validators.required],
        numAmount: ["", [Validators.required]],
        numMembershipFee: ["", [Validators.required]],
        numOperatorFee: ["", Validators.required],
        numTotalAmount: ["", [Validators.required]],
        txtAgencyCode: ["", Validators.required],
        txtReciptId: [""],
        datePaymnt: ["", Validators.required],
        ddnPaymentMethod: ["", Validators.required],
        phnPhoneNo: ["", Validators.required],
      }),
    });
  }

  ngOnDestroy() {
    sessionStorage.removeItem("arbenificiarylife");
    sessionStorage.removeItem("buysolidas");
    sessionStorage.removeItem("setornot");
    sessionStorage.removeItem("percentMax");
    this.unsubscribe.next(null);
    this.unsubscribe.complete();
  }
}
