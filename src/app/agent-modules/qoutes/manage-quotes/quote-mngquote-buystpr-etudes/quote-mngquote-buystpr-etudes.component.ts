import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { MatStepper } from "@angular/material/stepper";
import { MessageService } from "primeng/api";
import { QuoteMngquoteBuyAgentinfoComponent } from "../quote-mngquote-buy-agentinfo/quote-mngquote-buy-agentinfo.component";
import { QuoteMngquoteBuyBenfdtlsComponent } from "../quote-mngquote-buy-benfdtls/quote-mngquote-buy-benfdtls.component";
import { QuoteMngquoteBuyContinfoComponent } from "../quote-mngquote-buy-continfo/quote-mngquote-buy-continfo.component";
import { QuoteMngquoteBuyMedicdtlsComponent } from "../quote-mngquote-buy-medicdtls/quote-mngquote-buy-medicdtls.component";
import { QuoteMngquoteBuyPaysummaryLifeComponent } from "../quote-mngquote-buy-paysummary-life/quote-mngquote-buy-paysummary-life.component";
import { QuoteMngquoteBuyPrsnlinfoComponent } from "../quote-mngquote-buy-prsnlinfo/quote-mngquote-buy-prsnlinfo.component";
import { QuoteMngquoteBuySummaryComponent } from "../quote-mngquote-buy-summary/quote-mngquote-buy-summary.component";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ProductCode, ViewLifeQuoteResp } from "&app/agent-modules/models";
import {
  Customer,
  PaymentFees,
} from "&app/agent-modules/models/subscriptionDS";
import { UserService } from "&app/@core/services/user-service";
import { UserModule } from "&app/@shares/models/user-modules";

@Component({
  selector: "app-quote-mngquote-buystpr-etudes",
  templateUrl: "./quote-mngquote-buystpr-etudes.component.html",
  styleUrls: ["./quote-mngquote-buystpr-etudes.component.scss"],
  providers: [MessageService],
})
export class QuoteMngquoteBuystprEtudesComponent implements OnInit, OnDestroy {
  @ViewChild("stepper") myStepper: MatStepper;
  @ViewChild(QuoteMngquoteBuyAgentinfoComponent)
  childQuoteMngquoteBuyAgentinfo: QuoteMngquoteBuyAgentinfoComponent;
  @ViewChild(QuoteMngquoteBuyPrsnlinfoComponent)
  childQuoteMngquoteBuyPrsnlinfo: QuoteMngquoteBuyPrsnlinfoComponent;
  @ViewChild(QuoteMngquoteBuyContinfoComponent)
  childQuoteMngquoteBuyContinfo: QuoteMngquoteBuyContinfoComponent;
  @ViewChild(QuoteMngquoteBuyMedicdtlsComponent)
  childQuoteMngquoteBuyMedicdtls: QuoteMngquoteBuyMedicdtlsComponent;
  @ViewChild(QuoteMngquoteBuyBenfdtlsComponent)
  childQuoteMngquoteBuyBenfdtls: QuoteMngquoteBuyBenfdtlsComponent;
  @ViewChild(QuoteMngquoteBuySummaryComponent)
  childQuoteMngquoteBuySummary: QuoteMngquoteBuySummaryComponent;
  @ViewChild(QuoteMngquoteBuyPaysummaryLifeComponent)
  childQuoteMngquoteBuyPaysummaryLife: QuoteMngquoteBuyPaysummaryLifeComponent;

  selectedIndex = 0;
  agentinfo = false;
  checkaccpt = false;
  benificiaryvalidation = "";
  selectbeneficiary = true;
  cancervalue = false;
  cancerheartvalue = false;

  quoteManagerSteperForms: FormGroup;
  viewLifeQuoteResp: ViewLifeQuoteResp;
  customer: Customer;
  productcodeToNumber: number;
  productcode: string;
  date: Date;
  agentDetails: UserModule;

  constructor(
    private messageService: MessageService,
    private fb: FormBuilder,
    private userService: UserService,
  ) {
    this.handleQuoteEtudeForms();
  }

  ngOnInit() {
    this.handleQuoteEtudeForms();
    this.productcode = sessionStorage.getItem("prodtcode") || "";
    this.productcodeToNumber = Number(this.productcode);
    this.agentDetails = this.userService.getUserInfos();

    this.date = new Date();

    if (localStorage.getItem("QUOTE_DETAILS") !== null) {
      this.viewLifeQuoteResp = JSON.parse(
        localStorage.getItem("QUOTE_DETAILS") as string,
      );
    }

    if (
      this.productcodeToNumber === ProductCode.AZ_ASSUR_SOLIDAS &&
      sessionStorage?.getItem("buysolidas")
    ) {
      this.customer = JSON?.parse(sessionStorage?.getItem("buysolidas") || "");
    } else if (
      this.productcodeToNumber === ProductCode.AZ_ASSUR_ETUDES &&
      sessionStorage?.getItem("buyetudes")
    ) {
      this.customer = JSON?.parse(sessionStorage?.getItem("buyetudes") || "");
    } else if (
      this.productcodeToNumber === ProductCode.AZ_ASSUR_RETRAITE &&
      sessionStorage?.getItem("buyretraite")
    ) {
      this.customer = JSON?.parse(sessionStorage?.getItem("buyretraite") || "");
    } else if (
      this.productcodeToNumber === ProductCode.AZ_ASSURE_PROTECT &&
      sessionStorage?.getItem("buyprotecta")
    ) {
      this.customer = JSON?.parse(sessionStorage?.getItem("buyprotecta") || "");
    }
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

  btnAgentInfo() {
    if (this.childQuoteMngquoteBuyAgentinfo) {
      this.childQuoteMngquoteBuyAgentinfo.fnAgentInfo();
    }
  }
  handlePersonelInfo() {
    if (this.childQuoteMngquoteBuyPrsnlinfo) {
      this.childQuoteMngquoteBuyPrsnlinfo.onSubmitPersonelInfo();
    }
  }

  handleContratInfo() {
    if (this.childQuoteMngquoteBuyContinfo) {
      this.childQuoteMngquoteBuyContinfo.onSubmitContratInfo();
    }
  }

  handleHealthDetails() {
    if (this.childQuoteMngquoteBuyMedicdtls) {
      this.childQuoteMngquoteBuyMedicdtls.onSubmitHealthDetails();
    }
  }

  handleBeneficiary() {
    if (this.childQuoteMngquoteBuyBenfdtls) {
      this.childQuoteMngquoteBuyBenfdtls.onSubmitBeneficiary();
    }

    this.childQuoteMngquoteBuySummary.onsteppernext();
  }

  handleSumary() {
    if (this.childQuoteMngquoteBuySummary) {
      this.childQuoteMngquoteBuySummary.onSubmitSumary();
    }
  }

  async handleSave() {
    if (this.childQuoteMngquoteBuyPaysummaryLife) {
      this.childQuoteMngquoteBuyPaysummaryLife.handlePaymentSubmited();
    }
  }

  handleConclude() {
    if (this.childQuoteMngquoteBuySummary) {
      this.childQuoteMngquoteBuySummary.onSubmitConclude();
    }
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

    this.quoteManagerSteperForms.get("buySummaryForms")?.patchValue({
      agentFormControl: agentInfoFormsValues?.agentcode ?? "",
      titleFormControl: personalInfoFormsValues.title || "",
      firstnameFormControl: personalInfoFormsValues.firstname,
      lastnameFormControl: personalInfoFormsValues.lastname,
      genderFormControl: personalInfoFormsValues.gender || "",
      iddocFormControl: personalInfoFormsValues.iddoc || "",
      docnoFormControl: personalInfoFormsValues.docno || "",
      uploaddocFormControl: personalInfoFormsValues.uploaddoc.name || "",
      paymntfreqFormControl: contractInfoFormsValues.paymentfreq || "",
      amountFormControl: contractInfoFormsValues.payableamt || "",
      heightFormControl: healthDetailsFormsValues.numHeight || "",
      weightFormControl: healthDetailsFormsValues.numWeight || "",
      BPFormControl: healthDetailsFormsValues.numBP || "",
      ddnCancer: healthDetailsFormsValues.ddnCancer || "",
      ddnHeartDisease: healthDetailsFormsValues.ddnHeartDisease || "",
      ddnCommonDisease: healthDetailsFormsValues.commondisease || "",
      ddnPulmonaryDisease: healthDetailsFormsValues.pulmonarydisease || "",
      ddnHiv: healthDetailsFormsValues.ddnHiv || "",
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
      amt: contractInfoForms.payableamt,
      memfee: PaymentFees.MEMBERSHIP_FEES,
      totamt: totalMont.toString(),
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
      }),

      beneficiaryInfoForms: this.fb.group({
        beneficiary: ["", Validators.required],
      }),

      buySummaryForms: this.fb.group({
        agentFormControl: [""],
        titleFormControl: [""],
        firstnameFormControl: [],
        lastnameFormControl: [""],
        genderFormControl: [""],
        iddocFormControl: [""],
        docnoFormControl: [""],
        uploaddocFormControl: [""],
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
        signatureField: [null],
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
        paymentmethod: ["", Validators.required],
        phoneNo: [""],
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
