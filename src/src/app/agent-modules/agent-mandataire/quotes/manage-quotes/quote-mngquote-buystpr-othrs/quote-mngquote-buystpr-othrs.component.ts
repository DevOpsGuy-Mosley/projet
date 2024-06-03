import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { MatStepper } from "@angular/material/stepper";
import { MessageService } from "primeng/api";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { PaymentFees } from "&app/agent-modules/models/subscriptionDS";
import { UserService } from "&app/@core/services/user-service";
import { UserModule } from "&app/@shares";
import {
  ViewLifeQuoteResp,
  ViewLifeQuotesReq,
} from "&app/agent-modules/models/QuotesDS";
import {
  CustomerDS,
  CustomerReq,
  CustomerResp,
} from "&app/agent-modules/models";
import { Subject, take, takeUntil } from "rxjs";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { ActivatedRoute, Router } from "@angular/router";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { PATH_QUOTES, TranslationService } from "&app/@core/utils";
<<<<<<< HEAD:src/src/app/agent-modules/agent-mandataire/quotes/manage-quotes/quote-mngquote-buystpr-othrs/quote-mngquote-buystpr-othrs.component.ts
=======
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
>>>>>>> a1d6890c (refactor(update-to-15): updated angular 14 to 15):src/src/app/agent-modules/qoutes/manage-quotes/quote-mngquote-buystpr-othrs/quote-mngquote-buystpr-othrs.component.ts
import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { formatMount } from "&app/@core/utils/formatMount";
import { PERSONAL_TITLE } from "&app/@shares/constants";

@Component({
  selector: "app-quote-mngquote-buystpr-othrs",
  templateUrl: "./quote-mngquote-buystpr-othrs.component.html",
  styleUrls: ["./quote-mngquote-buystpr-othrs.component.scss"],
  providers: [MessageService],
})
export class QuoteMngquoteBuystprOthrsComponent implements OnInit, OnDestroy {
  private unsubscribe: Subject<unknown> = new Subject<unknown>();

  @ViewChild("stepper") myStepper: MatStepper;

  selectedIndex = 0;
  agentinfo = false;
  benificiaryvalidation = "";
  selectbeneficiary = true;
  quoteManagerSteperForms: FormGroup;
  date: Date;
  agentDetails: UserModule;
  viewLifeQuoteResp: ViewLifeQuoteResp;

  quoteSelectedId = "";
  customerId = "";
  customerReq: CustomerReq = { customerId: 0 };
  customerdetails: CustomerDS;
  customerResp: CustomerResp;

  constructor(
    private messageService: MessageService,
    private fb: FormBuilder,
    private userService: UserService,
    private route: ActivatedRoute,
    private customerservice: CustomerServiceService,
    private quoteservice: QuoteServiceService,
    private basicLoaderService: BasicLoaderService,
    private router: Router,
    private translationService: TranslationService,
    public formateNumbeService: FormateNumbeService,
  ) {
    this.handleQuoteEtudeForms();
  }
  ngOnInit() {
    this.date = new Date();
    this.agentDetails = this.userService.getUserInfos();
    this.getQueryParams();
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
            this.lifeQuotesView(lifeQuoteReq);
          }
        },
        error: () => {
          this.router.navigate([PATH_QUOTES.manageQuotes]);
          this.basicLoaderService.handleBundleLoading(false);
        },
      });
  }

  lifeQuotesView(lifeQuoteReq: ViewLifeQuotesReq) {
    this.quoteservice
      .LifeQuotesView(lifeQuoteReq)
      .pipe(take(1), takeUntil(this.unsubscribe))
      .subscribe({
        next: (data) => {
          this.viewLifeQuoteResp = data;
          this.basicLoaderService.handleBundleLoading(false);
        },
        error: () => {
          this.router.navigate([PATH_QUOTES.manageQuotes]);
          this.basicLoaderService.handleBundleLoading(false);
        },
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

  gethandleTranslateMessage(value: string) {
    let tiletTranslate = "";
    this.translationService
      .handleTranslateMessage(value)
      .subscribe((message) => {
        tiletTranslate = message;
      });
    return tiletTranslate;
  }

  handleInitialSumaryForms() {
    const {
      agentInfoForms,
      personalInfoForms,
      contractInfoForms,
      beneficiaryInfoForms,
    } = this.quoteManagerSteperForms.value;

    const titleSelected = PERSONAL_TITLE.find(
      (value) => value.value === personalInfoForms.title,
    );
    const translateGender = personalInfoForms.gender === "male" ? "ml" : "fml";
    this.quoteManagerSteperForms?.get("buySummaryForms")?.patchValue({
      agentFormControl: agentInfoForms.agentcode,
      titleFormControl: this.gethandleTranslateMessage(titleSelected.label),
      firstnameFormControl: personalInfoForms.firstname,
      lastnameFormControl: personalInfoForms.lastname,
      genderFormControl: this.gethandleTranslateMessage(translateGender),
      iddocFormControl: personalInfoForms.iddoc || "",
      docnoFormControl: personalInfoForms.docno || "",
      uploadVersoDocFormControl:
        personalInfoForms.iddocumentNameVerso.name || "",
      uploadRectoDocFormControl:
        personalInfoForms.iddocumentNameRecto.name || "",
      paymntfreqFormControl: contractInfoForms?.paymentfreq || "",
      amountFormControl:
        this.formateNumbeService.handleFormateCurrentNumber(
          contractInfoForms.payableamt,
        ) || "",
      benfFormControl: beneficiaryInfoForms.beneficiary || "",
    });
  }

  handleInitialPaySummaryForms() {
    const { contractInfoForms } = this.quoteManagerSteperForms.value;
    const payableamt = Number(contractInfoForms.payableamt);
    const totalMont = payableamt + PaymentFees.MEMBERSHIP_FEES;

    this.quoteManagerSteperForms.get("paySummaryForms")?.patchValue({
      amt: formatMount(contractInfoForms.payableamt),
      memfee: formatMount(PaymentFees.MEMBERSHIP_FEES),
      totamt: formatMount(totalMont),
      paymntFormControl: this.date,
      offername: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.product ?? "",
      operatorfee: 0,
      agencycode: this.agentDetails.codedp,
    });
  }

  handleQuoteEtudeForms() {
    this.quoteManagerSteperForms = this.fb.group({
      agentInfoForms: this.fb.group({
        agentcode: ["", Validators.required],
      }),

      personalInfoForms: this.fb.group({
        title: [0, Validators.required],
        lastname: ["", Validators.required],
        firstname: ["", Validators.required],
        gender: ["", Validators.required],
        iddoc: ["", Validators.required],
        docno: ["", Validators.required],
        iddocumentNameRecto: ["", Validators.required],
        iddocumentNameVerso: ["", Validators.required],
      }),

      contractInfoForms: this.fb.group({
        paymentfreq: [0, Validators.required],
        payableamt: [""],
      }),

      beneficiaryInfoForms: this.fb.group({
        beneficiary: ["LEGAL", Validators.required],
        beneficiariesData: [[]],
      }),

      buySummaryForms: this.fb.group({
        agentFormControl: [""],
        titleFormControl: [0],
        firstnameFormControl: [""],
        lastnameFormControl: [""],
        genderFormControl: [""],
        iddocFormControl: [""],
        docnoFormControl: [""],
        uploadVersoDocFormControl: [""],
        uploadRectoDocFormControl: [""],
        paymntfreqFormControl: [""],
        amountFormControl: [""],
        benfFormControl: [""],
        accptFormControl: ["", Validators.pattern],
        sign: [""],
      }),

      paySummaryForms: this.fb.group({
        offername: [""],
        amt: ["", Validators.required],
        memfee: ["", Validators.required],
        totamt: ["", Validators.required],
        agencycode: ["", Validators.required],
        reeciptid: [""],
        paymnt: ["", Validators.required],
        paymentmethod: ["MP001", Validators.required],
        phoneNo: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
        operatorfee: [""],
      }),
    });
  }

  ngOnDestroy() {
    sessionStorage.removeItem("arbenificiarylife");
    sessionStorage.removeItem("buysolidas");
    sessionStorage.removeItem("setornot");
    sessionStorage.removeItem("percentMax");
  }
}
