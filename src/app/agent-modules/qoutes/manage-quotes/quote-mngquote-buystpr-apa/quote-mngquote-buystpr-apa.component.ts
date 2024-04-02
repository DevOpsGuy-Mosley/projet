import { Component, OnDestroy, OnInit } from "@angular/core";
import { MessageService } from "primeng/api";

import {
  BuypolicyDocuments,
  ApaUnderwriter,
  Payment,
  InputApa,
  GetPolicyContractnoApaReq,
  GetPolicyContractNoResp,
  PaymentFees,
} from "&app/agent-modules/models/subscriptionDS";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import {
  ViewLifeQuotesReq,
  ViewapaQuoteResp,
} from "&app/agent-modules/models/QuotesDS";
import { CurrencyPipe } from "@angular/common";
import { ActivatedRoute } from "@angular/router";
import {
  CustomerDS,
  CustomerReq,
  CustomerResp,
} from "&app/agent-modules/models";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { Subject, take, takeUntil } from "rxjs";

@Component({
  selector: "app-quote-mngquote-buystpr-apa",
  templateUrl: "./quote-mngquote-buystpr-apa.component.html",
  styleUrls: ["./quote-mngquote-buystpr-apa.component.scss"],
  providers: [MessageService],
})
export class QuoteMngquoteBuystprApaComponent implements OnInit, OnDestroy {
  private unsubscribe: Subject<unknown> = new Subject<unknown>();

  selectedIndex = 0;
  buypolicyDocuments: BuypolicyDocuments = {
    files: [],
    sign: "",
  };
  apaUnderwriter: ApaUnderwriter = {
    categorySP: "",
    classSP: "",
    deathCapital: 0,
    disabilityCapital: 0,
    medicalFees: 0,
    deathPremium: 0,
    permanentDisabilityPremium: 0,
    medicalExpensesPremium: 0,
    annualPremium: 0,
    accessoryCompany: 0,
    tax: 0,
    premiumPaid: 0,
    effectiveDate: "",
    endDate: "",
    cotationNumber: "",
    ageSouscripteur: "",
  };

  payment: Payment = {
    paymentID: "",
    amount: 0,
    date: "",
    status: "",
    channelCode: "",
  };
  inputApa: InputApa = {
    email: "",
    payment: this.payment,
    apaUnderwriter: this.apaUnderwriter,
    sign: "",
    typeBeneficiaire: "",
    beneficiaries: [],
    codeAgent: "",
  };
  quoteSelectedId = "";
  customerId = "";
  customerReq: CustomerReq = { customerId: 0 };
  customerResp: CustomerResp;

  apinamerq: GetPolicyContractnoApaReq = {
    customerEmail: "",
    productCode: "",
    subscriptionProductType: 0,
    buypolicyDocuments: this.buypolicyDocuments,
    inputAPA: this.inputApa,
    quoteid: "",
  };

  getPolicyContractNoResp: GetPolicyContractNoResp;
  agentinfo = false;
  checkaccpt = false;
  benificiaryvalidation = "";
  quoteApaSteperForms: FormGroup;
  date: Date;
  viewapaQuoteResp: ViewapaQuoteResp;
  customerdetails: CustomerDS;

  constructor(
    private messageService: MessageService,
    private fb: FormBuilder,
    private currencypipe: CurrencyPipe,
    private route: ActivatedRoute,
    private customerservice: CustomerServiceService,
    private quoteservice: QuoteServiceService,
  ) {}

  ngOnInit() {
    this.getQueryParams();
    this.handleQuoteEtudeForms();
    this.getCustomerDetail();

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
    this.customerservice
      .getCustomerDetails(this.customerReq)
      .pipe(take(1), takeUntil(this.unsubscribe))
      .subscribe((data: CustomerResp) => {
        if (data.apistatus) {
          this.customerResp = data;
          this.customerdetails = this.customerResp.customerdetails;

          const lifeQuoteReq = {
            customerEmail: this.customerdetails.emailId,
            customerid: this.customerId,
            quoteid: this.quoteSelectedId,
          };
          this.getAPAQuoteView(lifeQuoteReq);
        }
      });
  }

  getAPAQuoteView(lifeQuoteReq: ViewLifeQuotesReq) {
    {
      this.quoteservice
        .APAQuoteView(lifeQuoteReq)
        .pipe(take(1), takeUntil(this.unsubscribe))
        .subscribe(async (data) => (this.viewapaQuoteResp = data));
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

  Checkaccept(event: boolean) {
    this.checkaccpt = event;
  }

  BeneficiaryValidation(event: Event) {
    const { target } = event;
    this.benificiaryvalidation = (target as HTMLButtonElement).value;
  }

  agentInfoValidity(data: boolean) {
    this.agentinfo = data;
  }

  handleSumaryInitialValue() {
    const agentInfoFormsValues =
      this.quoteApaSteperForms?.value?.agentInfoForms;
    const personalInfoFormsValues =
      this.quoteApaSteperForms?.value?.personalInfoForms;
    const contractInfoFormsValues =
      this.quoteApaSteperForms?.value?.contractInfoForms;
    const beneficiaryInfoFormsValues =
      this.quoteApaSteperForms?.value?.beneficiaryInfoForms;

    this.quoteApaSteperForms.get("buySummaryForms")?.patchValue({
      agentFormControl: agentInfoFormsValues.agentcodeFormControl,
      phoneFormControl: personalInfoFormsValues.phoneFormControl,
      mailFormControl: personalInfoFormsValues.mailFormControl,
      genderFormControl: personalInfoFormsValues.genderFormControl,
      dobFormControl: personalInfoFormsValues.dobFormControl,
      iddocFormControl: personalInfoFormsValues.iddocFormControl,
      docnoFormControl: personalInfoFormsValues.docnoFormControl,
      uploaddocFormControl: personalInfoFormsValues.uploaddoc?.name,
      manualworkFormControl: contractInfoFormsValues.manualworkFormControl,
      actFormControl: contractInfoFormsValues.actFormControl,
      deathFormControl: contractInfoFormsValues.deathFormControl,
      disabilityFormControl: contractInfoFormsValues.disabilityFormControl,
      totcostFormControl: contractInfoFormsValues.totcostFormControl,
      effdateFormControl: contractInfoFormsValues.effdateFormControl,
      duedateFormControl: contractInfoFormsValues.duedateFormControl,
      benfFormControl: beneficiaryInfoFormsValues.selctbenfFormControl,
      accptFormControl: [""],
      sign: "",
    });
  }

  handleInitialPaySummaryForms() {
    const { contractInfoForms, agentInfoForms } =
      this.quoteApaSteperForms.value;

    const payableamt = parseFloat(contractInfoForms.payableamt);
    const totalMont = payableamt + PaymentFees.MEMBERSHIP_FEES;

    this.quoteApaSteperForms.get("paySummaryForms")?.patchValue({
      memfeeFormControl: PaymentFees.MEMBERSHIP_FEES,
      paymntFormControl: this.date,
      offernameFormControl: sessionStorage.getItem("pdtname") ?? "",
      agencycodeFormControl: agentInfoForms.agentcodeFormControl,
    });

    if (
      this.viewapaQuoteResp?.apaquoteValuesObj?.tarificateurAPAObj?.premiumPaid
    ) {
      this.quoteApaSteperForms.get("paySummaryForms")?.patchValue({
        amtFormControl: this.currencypipe.transform(
          this.viewapaQuoteResp?.apaquoteValuesObj?.tarificateurAPAObj?.premiumPaid
            .toString()
            .replace(/\D/g, "")
            .replace(/^ +/, ""),
          "CAD",
          "",
          "1.0-0",
          "fr",
        ),
        totamtFormControl: this.currencypipe.transform(
          this.viewapaQuoteResp?.apaquoteValuesObj?.tarificateurAPAObj?.premiumPaid
            .toString()
            .replace(/\D/g, "")
            .replace(/^ +/, ""),
          "CAD",
          "",
          "1.0-0",
          "fr",
        ),
      });
    } else {
      this.quoteApaSteperForms.get("paySummaryForms")?.patchValue({
        amtFormControl: contractInfoForms.payableamt,
        totamtFormControl: totalMont.toString(),
      });
    }
  }

  handleQuoteEtudeForms() {
    this.quoteApaSteperForms = this.fb.group({
      agentInfoForms: this.fb.group({
        agentcodeFormControl: [""],
      }),

      personalInfoForms: this.fb.group({
        phoneFormControl: ["", Validators.required],
        mailFormControl: ["", [Validators.required, Validators.email]],
        genderFormControl: ["", Validators.required],
        dobFormControl: ["", Validators.required],
        iddocFormControl: ["", Validators.required],
        docnoFormControl: ["", Validators.required],
        uploaddoc: ["", Validators.required],
      }),

      contractInfoForms: this.fb.group({
        actFormControl: ["", Validators.required],
        amtFormControl: ["", Validators.required],
        manualworkFormControl: ["", Validators.required],
        deathFormControl: ["", Validators.required],
        disabilityFormControl: ["", Validators.required],
        totcostFormControl: ["", Validators.required],
        effdateFormControl: ["", Validators.required],
        duedateFormControl: ["", Validators.required],
      }),

      beneficiaryInfoForms: this.fb.group({
        selctbenfFormControl: ["", Validators.required],
      }),

      buySummaryForms: this.fb.group({
        agentFormControl: [""],
        phoneFormControl: [""],
        mailFormControl: [""],
        genderFormControl: [""],
        dobFormControl: [""],
        iddocFormControl: [""],
        docnoFormControl: [""],
        uploaddocFormControl: [""],
        actFormControl: [""],
        manualworkFormControl: [""],
        deathFormControl: [""],
        disabilityFormControl: [""],
        totcostFormControl: [""],
        effdateFormControl: [""],
        duedateFormControl: [""],
        benfFormControl: [""],
        accptFormControl: ["", Validators.required],
        sign: [""],
      }),

      paySummaryForms: this.fb.group({
        offernameFormControl: [""],
        amtFormControl: [""],
        memfeeFormControl: [""],
        totamtFormControl: ["", Validators.required],
        agencycodeFormControl: [""],
        reeciptidFormControl: ["", Validators.required],
        paymntFormControl: ["", Validators.required],
        paymentmethodFormControl: ["", Validators.required],
        phoneNoFormControl: ["", Validators.required],
      }),
    });
  }

  ngOnDestroy() {
    sessionStorage.removeItem("arbenificiary");
    sessionStorage.removeItem("buyapa");
    sessionStorage.removeItem("setornot");
    sessionStorage.removeItem("percentMax");
    this.unsubscribe.next(null);
    this.unsubscribe.complete();
  }
}
