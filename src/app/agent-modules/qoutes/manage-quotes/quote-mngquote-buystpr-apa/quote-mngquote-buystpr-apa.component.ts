import { Component, OnDestroy, OnInit } from "@angular/core";
import { MessageService } from "primeng/api";

import { PaymentFees } from "&app/agent-modules/models/subscriptionDS";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ViewapaQuoteResp } from "&app/agent-modules/models/QuotesDS";
import { ActivatedRoute } from "@angular/router";
import {
  CustomerDS,
  CustomerReq,
  CustomerResp,
} from "&app/agent-modules/models";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { Subject, switchMap, take, takeUntil } from "rxjs";
import { BasicLoaderService } from "&app/interceptor/basic-loader.service";
import { CommonService } from "&app/agent-modules/commonutilservices/common.service";

@Component({
  selector: "app-quote-mngquote-buystpr-apa",
  templateUrl: "./quote-mngquote-buystpr-apa.component.html",
  styleUrls: ["./quote-mngquote-buystpr-apa.component.scss"],
  providers: [MessageService],
})
export class QuoteMngquoteBuystprApaComponent implements OnInit, OnDestroy {
  private unsubscribe: Subject<unknown> = new Subject<unknown>();

  quoteSelectedId = "";
  customerId = "";
  customerReq: CustomerReq = { customerId: 0 };
  customerResp: CustomerResp;
  selectedIndex = 0;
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
    private route: ActivatedRoute,
    private customerservice: CustomerServiceService,
    private quoteservice: QuoteServiceService,
    public loaderSrvice: BasicLoaderService,
    private commonService: CommonService,
  ) {}

  ngOnInit() {
    this.getQueryParams();
    this.handleQuoteEtudeForms();
    this.getAPAQuoteDetails();

    this.date = new Date();
  }

  getQueryParams() {
    this.quoteSelectedId = this.route.snapshot.paramMap.get("quoteId") ?? "";

    this.route.queryParams.subscribe((params) => {
      this.customerId = params.customerId;
      this.customerReq.customerId = Number(this.customerId);
    });
  }

  getAPAQuoteDetails() {
    this.customerservice
      .getCustomerDetails(this.customerReq)
      .pipe(
        switchMap((customerDetails: CustomerResp) => {
          this.customerResp = customerDetails;
          this.customerdetails = this.customerResp.customerdetails;
          const lifeQuoteReq = {
            customerEmail: this.customerdetails.emailId,
            customerid: this.customerId,
            quoteid: this.quoteSelectedId,
          };
          this.loaderSrvice.handleRequestLoading(true);
          return this.quoteservice.APAQuoteView(lifeQuoteReq);
        }),
        take(1),
        takeUntil(this.unsubscribe),
      )
      .subscribe((quoteView: ViewapaQuoteResp) => {
        this.viewapaQuoteResp = quoteView;
        this.formsInitialValue();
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

  formsInitialValue() {
    const dob = this.commonService.stringToDate(
      this.customerdetails?.dob ?? "",
      "dd-MM-yyyy",
      "-",
    );
    this.quoteApaSteperForms.get("personalInfoForms")?.patchValue({
      phoneFormControl: this.customerdetails?.phoneNumber,
      mailFormControl: this.customerdetails?.emailId,
      dobFormControl: dob,
    });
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
    const { apaquoteValuesObj } = this.viewapaQuoteResp;
    const tarificateurAPAObj = apaquoteValuesObj.tarificateurAPAObj;
    const payableamt = parseFloat(contractInfoForms.payableamt);
    const totalMont = payableamt + PaymentFees.MEMBERSHIP_FEES;

    this.quoteApaSteperForms.get("paySummaryForms")?.patchValue({
      memfeeFormControl: PaymentFees.MEMBERSHIP_FEES,
      paymntFormControl: this.date,
      offernameFormControl: sessionStorage.getItem("pdtname") ?? "",
      agencycodeFormControl: agentInfoForms.agentcodeFormControl,
    });

    if (tarificateurAPAObj?.premiumPaid) {
      this.quoteApaSteperForms.get("paySummaryForms")?.patchValue({
        amtFormControl: tarificateurAPAObj?.premiumPaid,
        totamtFormControl: tarificateurAPAObj?.premiumPaid,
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
