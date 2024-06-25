import { Component, OnDestroy, OnInit } from "@angular/core";
import { MessageService } from "primeng/api";

import { PaymentFees } from "&app/agent-modules/models/subscriptionDS";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ViewapaQuoteResp } from "&app/agent-modules/models/QuotesDS";
import { ActivatedRoute, Router } from "@angular/router";
import {
  CustomerDS,
  CustomerReq,
  CustomerResp,
} from "&app/agent-modules/models";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { Subject, switchMap, take, takeUntil } from "rxjs";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { CommonService } from "&app/agent-modules/commonutilservices/common.service";
import { PATH_QUOTES, TranslationService } from "&app/@core/utils";

import { DatePipe } from "@angular/common";
import { formatMount } from "&app/@core/utils/formatMount";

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
    public datepipe: DatePipe,
    private commonService: CommonService,
    private basicLoaderService: BasicLoaderService,
    private router: Router,
    private translationService: TranslationService,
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
    this.basicLoaderService.handleBundleLoading(true);
    this.customerservice
      .getCustomerDetails(this.customerReq)
      .pipe(
        take(3),
        takeUntil(this.unsubscribe),
        switchMap((customerDetails: CustomerResp) => {
          this.customerResp = customerDetails;
          this.customerdetails = this.customerResp.customerdetails;

          this.basicLoaderService.handleBundleLoading(false);
          const lifeQuoteReq = {
            customerEmail: this.customerdetails.emailId,
            customerid: this.customerId,
            quoteid: this.quoteSelectedId,
          };

          return this.quoteservice.APAQuoteView(lifeQuoteReq);
        }),
      )
      .subscribe({
        next: (quoteView: ViewapaQuoteResp) => {
          this.basicLoaderService.handleBundleLoading(false);
          this.viewapaQuoteResp = quoteView;

          this.formsInitialValue();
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

  formsInitialValue() {
    const formatDobDate =
      this.datepipe.transform(this.customerdetails?.dob, "yyyy-MM-dd") || "";
    this.quoteApaSteperForms.get("personalInfoForms")?.patchValue({
      phoneFormControl: this.customerdetails?.phoneNumber,
      mailFormControl: this.customerdetails?.emailId,
      dobFormControl: formatDobDate,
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
      iddocumentNameRecto: personalInfoFormsValues.iddocumentNameRecto.name,
      iddocumentNameVerso: personalInfoFormsValues.iddocumentNameVerso?.name,
      manualworkFormControl: this.translationService.translateYesOrNo(
        contractInfoFormsValues.manualworkFormControl,
      ),
      actFormControl: contractInfoFormsValues.actFormControl,
      deathFormControl: contractInfoFormsValues.deathFormControl,
      disabilityFormControl: contractInfoFormsValues.disabilityFormControl,
      totcostFormControl: contractInfoFormsValues.totcostFormControl,
      effdateFormControl: contractInfoFormsValues.effdateFormControl,
      duedateFormControl: contractInfoFormsValues.duedateFormControl,
      benfFormControl: beneficiaryInfoFormsValues.typeBeneficiaire,
      accptFormControl: "",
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
      memfeeFormControl: formatMount(PaymentFees.MEMBERSHIP_FEES),
      paymntFormControl: this.date,
      offernameFormControl: sessionStorage.getItem("pdtname") ?? "",
      agencycodeFormControl: agentInfoForms.agentcodeFormControl,
    });

    if (tarificateurAPAObj?.premiumPaid) {
      this.quoteApaSteperForms.get("paySummaryForms")?.patchValue({
        amtFormControl: formatMount(tarificateurAPAObj?.premiumPaid),
        totamtFormControl: formatMount(tarificateurAPAObj?.premiumPaid),
      });
    } else {
      this.quoteApaSteperForms.get("paySummaryForms")?.patchValue({
        amtFormControl: formatMount(contractInfoForms.payableamt),
        totamtFormControl: formatMount(totalMont),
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
        iddocumentNameRecto: ["", Validators.required],
        iddocumentNameVerso: ["", Validators.required],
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
        typeBeneficiaire: ["LEGAL", Validators.required],
        artblBenificiary: [[]],
      }),

      buySummaryForms: this.fb.group({
        agentFormControl: [""],
        phoneFormControl: [""],
        mailFormControl: [""],
        genderFormControl: [""],
        dobFormControl: [""],
        iddocFormControl: [""],
        docnoFormControl: [""],
        iddocumentNameRecto: [""],
        iddocumentNameVerso: [""],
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
        reeciptidFormControl: [""],
        paymntFormControl: ["", Validators.required],
        paymentmethodFormControl: ["", Validators.required],
        phoneNoFormControl: [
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

  ngOnDestroy() {
    sessionStorage.removeItem("arbenificiary");
    sessionStorage.removeItem("buyapa");
    sessionStorage.removeItem("setornot");
    sessionStorage.removeItem("percentMax");
    this.unsubscribe.next(null);
    this.unsubscribe.complete();
  }
}
