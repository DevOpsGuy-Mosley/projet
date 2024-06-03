import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { MatStepper } from "@angular/material/stepper";
import { MessageService } from "primeng/api";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import {
  CustomerDS,
  CustomerReq,
  CustomerResp,
  ViewLifeQuoteResp,
  ViewLifeQuotesReq,
} from "&app/agent-modules/models";
import { PaymentFees } from "&app/agent-modules/models/subscriptionDS";
import { UserService } from "&app/@core/services/user-service";
import { UserModule } from "&app/@shares/models/user-modules";
import { ActivatedRoute, Router } from "@angular/router";
import { Subject, take, takeUntil } from "rxjs";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
<<<<<<< HEAD:src/src/app/agent-modules/agent-mandataire/quotes/manage-quotes/quote-mngquote-buystpr-etudes/quote-mngquote-buystpr-etudes.component.ts
=======
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
>>>>>>> a1d6890c (refactor(update-to-15): updated angular 14 to 15):src/src/app/agent-modules/qoutes/manage-quotes/quote-mngquote-buystpr-etudes/quote-mngquote-buystpr-etudes.component.ts
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { PATH_QUOTES, TranslationService } from "&app/@core/utils";
import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { formatMount } from "&app/@core/utils/formatMount";
import { PERSONAL_TITLE } from "&app/@shares/constants";

@Component({
  selector: "app-quote-mngquote-buystpr-etudes",
  templateUrl: "./quote-mngquote-buystpr-etudes.component.html",
  styleUrls: ["./quote-mngquote-buystpr-etudes.component.scss"],
  providers: [MessageService],
})
export class QuoteMngquoteBuystprEtudesComponent implements OnInit, OnDestroy {
  private unsubscribe: Subject<unknown> = new Subject<unknown>();

  @ViewChild("stepper") myStepper: MatStepper;

  selectedIndex = 0;
  agentinfo = false;
  titleSelected = { label: "", value: "" };

  quoteSelectedId = "";
  customerId = "";
  customerReq: CustomerReq = { customerId: 0 };
  quoteManagerSteperForms: FormGroup;
  viewLifeQuoteResp: ViewLifeQuoteResp;
  date: Date;
  agentDetails: UserModule;
  customerResp: CustomerResp;
  customerdetails: CustomerDS;

  constructor(
    private messageService: MessageService,
    private fb: FormBuilder,
    private userService: UserService,
    private route: ActivatedRoute,
    private customerservice: CustomerServiceService,
    private quoteservice: QuoteServiceService,
    private basicLoaderService: BasicLoaderService,
    private router: Router,
    public formateNumbeService: FormateNumbeService,
    private translationService: TranslationService,
  ) {
    this.handleQuoteEtudeForms();
  }

  ngOnInit() {
    this.agentDetails = this.userService.getUserInfos();
    this.getQueryParams();
    this.getCustomerDetail();
    this.handleQuoteEtudeForms();
    this.date = new Date();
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
      .pipe(take(3), takeUntil(this.unsubscribe))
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
          this.basicLoaderService.handleBundleLoading(false);
        },
      });
  }

  lifeQuotesView(lifeQuoteReq: ViewLifeQuotesReq) {
    this.quoteservice
      .LifeQuotesView(lifeQuoteReq)
      .pipe(take(3), takeUntil(this.unsubscribe))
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
    const agentInfoFormsValues =
      this.quoteManagerSteperForms?.value?.agentInfoForms;
    const personalInfoFormsValues =
      this.quoteManagerSteperForms?.value?.personalInfoForms;
    const contractInfoFormsValues =
      this.quoteManagerSteperForms?.value?.contractInfoForms;
    const healthDetailsFormsValues =
      this.quoteManagerSteperForms?.value?.healthDetailsForms;
    const beneficiaryInfoFormsValues =
      this.quoteManagerSteperForms?.value?.beneficiaryInfoForms;

    this.titleSelected = PERSONAL_TITLE.find(
      (value) => value.value === personalInfoFormsValues.title,
    );
    const translateGender =
      personalInfoFormsValues.gender === "male" ? "ml" : "fml";

    this.quoteManagerSteperForms.get("buySummaryForms")?.patchValue({
      agentFormControl: agentInfoFormsValues?.agentcode ?? "",
      titleFormControl: this.gethandleTranslateMessage(
        this.titleSelected.label,
      ),

      firstnameFormControl: personalInfoFormsValues.firstname,
      lastnameFormControl: personalInfoFormsValues.lastname,
      genderFormControl: this.gethandleTranslateMessage(translateGender),
      iddocFormControl: personalInfoFormsValues.iddoc || "",
      docnoFormControl: personalInfoFormsValues.docno || "",
      iddocumentNameRecto:
        personalInfoFormsValues.iddocumentNameRecto.name || "",
      iddocumentNameVerso:
        personalInfoFormsValues.iddocumentNameVerso.name || "",
      paymntfreqFormControl: contractInfoFormsValues.paymentfreq || "",
      amountFormControl:
        this.formateNumbeService.handleFormateCurrentNumber(
          contractInfoFormsValues.payableamt,
        ) || "",
      heightFormControl: healthDetailsFormsValues.numHeight || "",
      weightFormControl: healthDetailsFormsValues.numWeight || "",
      BPFormControl: healthDetailsFormsValues.numBP || "",
      ddnCancer:
        this.translationService.translateYesOrNo(
          healthDetailsFormsValues.ddnCancer,
        ) || "",
      ddnHeartDisease:
        this.translationService.translateYesOrNo(
          healthDetailsFormsValues.ddnHeartDisease,
        ) || "",
      ddnCommonDisease:
        this.translationService.translateYesOrNo(
          healthDetailsFormsValues.commondisease,
        ) || "",
      ddnPulmonaryDisease:
        this.translationService.translateYesOrNo(
          healthDetailsFormsValues.pulmonarydisease,
        ) || "",
      ddnHiv:
        this.translationService.translateYesOrNo(
          healthDetailsFormsValues.ddnHiv,
        ) || "",
      benfFormControl: beneficiaryInfoFormsValues.beneficiary || "",
      signatureField: [],
      sign: "",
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
        title: ["", Validators.required],
        lastname: ["", Validators.required],
        firstname: ["", Validators.required],
        gender: ["", Validators.required],
        iddoc: ["", Validators.required],
        docno: ["", Validators.required],
        iddocumentNameRecto: ["", Validators.required],
        iddocumentNameVerso: ["", Validators.required],
      }),

      contractInfoForms: this.fb.group({
        paymentfreq: ["", Validators.required],
        payableamt: [""],
      }),

      healthDetailsForms: this.fb.group({
        numHeight: ["", Validators.required],
        numWeight: ["", Validators.required],
        numBP: ["", Validators.required],
        ddnCancer: ["", Validators.required],
        ddnHeartDisease: ["", Validators.required],
        ddnHiv: ["", Validators.required],
        ddnSelectHeartDisease: [""],
        ddnCommonDisease: [""],
        commondisease: [""],
        ddnPulmonryDisease: [""],
        pulmonarydisease: [""],
        arhealthresp: [[]],
      }),

      beneficiaryInfoForms: this.fb.group({
        beneficiary: ["LEGAL", Validators.required],
        beneficiariesData: [[]],
      }),

      buySummaryForms: this.fb.group({
        agentFormControl: [""],
        titleFormControl: [""],
        firstnameFormControl: [],
        lastnameFormControl: [""],
        genderFormControl: [""],
        iddocFormControl: [""],
        docnoFormControl: [""],
        iddocumentNameRecto: [""],
        iddocumentNameVerso: [""],
        paymntfreqFormControl: [""],
        amountFormControl: [""],
        heightFormControl: [""],
        weightFormControl: [""],
        BPFormControl: [""],
        ddnCancer: [""],
        ddnHeartDisease: [""],
        ddnCommonDisease: [""],
        ddnPulmonaryDisease: [""],
        ddnHiv: [""],
        benfFormControl: [""],
        accptFormControl: [""],
        sign: [""],
      }),

      paySummaryForms: this.fb.group({
        offername: ["", Validators.required],
        amt: ["", Validators.required],
        memfee: ["", Validators.required],
        totamt: ["", Validators.required],
        agencycode: ["", Validators.required],
        reeciptid: [""],
        paymnt: [""],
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
    this.unsubscribe.next(null);
    this.unsubscribe.complete();
  }
}
