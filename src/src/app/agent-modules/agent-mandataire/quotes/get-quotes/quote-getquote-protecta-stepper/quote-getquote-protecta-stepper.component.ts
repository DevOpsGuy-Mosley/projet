import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { MatStepper } from "@angular/material/stepper";
import { MessageService } from "primeng/api";
import { QuoteGetquoteProtectaSubscriptionComponent } from "../quote-getquote-protecta-subscription/quote-getquote-protecta-subscription.component";
import {
  SaveLifeQuoteValuesResp,
  QuoteReferenceValues,
} from "&app/agent-modules/models/LifeQuoteCalcDS";
import {
  LifeQuoteProtectaQouteCalcs,
  LifeQuoteProtectarespReq,
  LifeQuoteProtectaresp,
  SaveProtectaQuoteValuesReq,
} from "&app/agent-modules/models/LifeQuoteCalcProtDS";
import { Errors } from "&app/agent-modules/models/commonDS";
import { LifequotecalcprotServiceService } from "&app/agent-modules/services/lifequotecalcprot-service.service";
import { QuoteGetquoteSuccesspopupComponent } from "../quote-getquote-successpopup/quote-getquote-successpopup.component";
import { CustomerInfos, CustomerShareService } from "&app/@shares";
import { QuoteCreatingConditionsDialogComponent } from "../quote-creating-conditions-dialog/quote-creating-conditions-dialog.component";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { TranslationService } from "&app/@core/utils";
import { CommonService } from "&app/agent-modules/commonutilservices/common.service";
import { formatWord } from "&app/@core/utils/format-words";
import { initialContributionValidator } from "&app/@core/utils/initialContributionValidator";
import { ProductName } from "&app/agent-modules/models";
import { CurrencyPipe, DatePipe } from "@angular/common";
import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { dateFormat } from "&app/@core/utils/format-date";

@Component({
  selector: "app-quote-getquote-protecta-stepper",
  templateUrl: "./quote-getquote-protecta-stepper.component.html",
  styleUrls: ["./quote-getquote-protecta-stepper.component.scss"],
  providers: [MessageService],
})
export class QuoteGetquoteProtectaStepperComponent
  implements OnInit, OnDestroy
{
  @ViewChild("stepper") myStepper: MatStepper;
  @ViewChild(QuoteGetquoteProtectaSubscriptionComponent)
  childquoteGetquoteProtectaSubscription: QuoteGetquoteProtectaSubscriptionComponent;

  saveLifeQuoteValuesResp: SaveLifeQuoteValuesResp;
  quote = false;
  quoteReferenceValues: QuoteReferenceValues = {
    autoKey: 0,
    productName: "",
    nUM_PROD: 0,
    planName: "",
    nUM_REGIME: 0,
    tX_GEST: 0,
    tX_ACQ: 0,
    tX_CHARG: 0,
    tX_TAXE: 0,
    pRIME_DC_AN: 0,
    pRIME_TIRAGE: 0,
    tXINT_SIMUL: 0,
    initialContribution: 0,
    term_yrs: 0,
    quoteValidity: 0,
    renteFuneral: 0,
  };
  lifeQuoteProtectaQouteCalcs: LifeQuoteProtectaQouteCalcs = {
    genderType: 0,
    productcode: 0,
    planCode: 0,
    subscriptionType: 0,
    date_simulation: "",
    age_ret: 0,
    age_act: 0,
    date_naissance: "",
    capital_garanti: 0,
    duree_en_annee: 0,
    prime_annuelle: 0,
    tX_GEST: 0,
    quoteReferenceValuesObj: this.quoteReferenceValues,
  };

  lifeQuoteProtectarespReq: LifeQuoteProtectarespReq = {
    agentId: 0,
    genderType: 0,
    capital_garanti: 0,
    dob: "",
  };
  errors: Errors = {
    errorrCode: "",
    actualError: "",
    errorrTitle: "",
    errorrMessage: "",
  };

  lifeQuoteProtectaresp: LifeQuoteProtectaresp = {
    apiStatus: false,
    lifeQuoteProtectaQouteCalcsobj: this.lifeQuoteProtectaQouteCalcs,
    lifeQuoteProtectarespReqObj: this.lifeQuoteProtectarespReq,
    apiErrorDtls: this.errors,
  };

  saveProtectaQuoteValuesReq: SaveProtectaQuoteValuesReq = {
    customerEmail: "",
    lifeQuoteProtectarespObj: this.lifeQuoteProtectaresp,
  };

  subscpnstatus = false;
  isSubmitedLoading = false;
  customer: CustomerInfos;
  quoteProtectaForms: FormGroup;

  constructor(
    private dialog: MatDialog,
    private lifequotecalcprotservice: LifequotecalcprotServiceService,
    private customerShareService: CustomerShareService,
    private translationService: TranslationService,
    private fb: FormBuilder,
    private currencypipe: CurrencyPipe,
    private commonService: CommonService,
    private formateNumbeService: FormateNumbeService,
    private customerService: CustomerServiceService,
    public datepipe: DatePipe,
  ) {
    this.handleQuoteProtectaForms();
  }

  ngOnInit() {
    this.translationService.handleTranslation();
    this.getCustomerSubscript();
    this.onSelecteSubscriber();
  }

  getCustomerSubscript() {
    this.customerShareService.getCustomer().subscribe((currentCustomer) => {
      this.customer = currentCustomer;
    });
    this.initialiseFormValues();
  }

  initialiseFormValues() {
    let dateofBirth: Date | string;
    if (typeof this.customer.dateofBirth === "string") {
      dateofBirth = dateFormat(
        this.customer.dateofBirth,
        this.customerService.isLeadSelected,
        this.datepipe,
      );
    } else {
      dateofBirth = this.customer?.dateofBirth;
    }
    const genderFormatted = formatWord(this.customer?.gender ?? "");

    this.quoteProtectaForms?.get("protectaSubscriptionForms")?.patchValue({
      genderFormControl: genderFormatted,
      dobFormControl: dateofBirth ?? "",
    });
  }

  onSelecteSubscriber() {
    if (this.customer.emailID === "") {
      const dialogRef = this.dialog.open(
        QuoteCreatingConditionsDialogComponent,
        {
          disableClose: true,
        },
      );

      dialogRef?.afterClosed().subscribe(() => {
        this.getCustomerSubscript();
      });
    } else {
      this.getCustomerSubscript();
    }
  }

  CheckSubscpnValidity(data: boolean) {
    this.subscpnstatus = data;
  }

  aftersubmit(data: LifeQuoteProtectaresp) {
    setTimeout(() => {
      this.myStepper.selectedIndex = 2;
      this.initialValueprotectaViewQuoteForms(data);
    }, 1);
  }

  SubmitSubscptn() {
    if (this.childquoteGetquoteProtectaSubscription) {
      this.childquoteGetquoteProtectaSubscription.onSubmit();
    }
  }

  SaveQuote() {
    this.isSubmitedLoading = true;
    this.lifeQuoteProtectaresp =
      this.lifequotecalcprotservice.getProtSubDetails() as LifeQuoteProtectaresp;
    this.saveProtectaQuoteValuesReq.lifeQuoteProtectarespObj =
      this.lifeQuoteProtectaresp;
    this.saveProtectaQuoteValuesReq.customerEmail = this.customer.emailID || "";

    this.lifequotecalcprotservice
      .LifeQuoteCalcProtSave(this.saveProtectaQuoteValuesReq)
      .subscribe(async (data) => {
        this.saveLifeQuoteValuesResp = data;
        if (this.saveLifeQuoteValuesResp.apiStatus) {
          this.customerShareService.setCustomer({
            emailID: "",
            firstName: "",
            lastName: "",
            phoneNumber: "",
            dateofBirth: "",
          });
          this.dialog.open(QuoteGetquoteSuccesspopupComponent);
        }
      });
  }

  initialValueprotectaViewQuoteForms(
    lifeQuoteProtectaresp: LifeQuoteProtectaresp,
  ) {
    const { lifeQuoteProtectarespReqObj, lifeQuoteProtectaQouteCalcsobj } =
      lifeQuoteProtectaresp;
    const { protectaSubscriptionForms } = this.quoteProtectaForms.value;

    const premiumFormControlvalue =
      this.formateNumbeService.handleFormateCurrentNumber(
        lifeQuoteProtectaQouteCalcsobj.prime_annuelle,
      );

    const capitalFormControl =
      this.formateNumbeService.handleFormateCurrentNumber(
        lifeQuoteProtectarespReqObj.capital_garanti,
      );

    this.quoteProtectaForms?.get("protectaViewQuoteForms")?.patchValue({
      productFormControl: ProductName.AZ_ASSURE_PROTECT,
      genderFormControl: protectaSubscriptionForms.genderFormControl,
      capitalFormControl: capitalFormControl,
      premiumFormControl: premiumFormControlvalue,
      ageFormControl: lifeQuoteProtectaQouteCalcsobj.age_act,
    });
  }

  handleQuoteProtectaForms() {
    this.quoteProtectaForms = this.fb.group({
      customerEtudesForms: this.fb.group({
        firstName: ["", Validators.required],
        lastName: ["", Validators.required],
        emailID: ["", [Validators.required, Validators.email]],
        phoneNumber: ["", Validators.required],
      }),

      protectaSubscriptionForms: this.fb.group({
        genderFormControl: ["", Validators.required],
        initcontrbtnFormControl: [
          "",
          [Validators.required, initialContributionValidator],
        ],
        dobFormControl: ["", Validators.required],
      }),

      protectaViewQuoteForms: this.fb.group({
        productFormControl: ["", Validators.required],
        genderFormControl: ["", Validators.required],
        ageFormControl: ["", Validators.required],
        premiumFormControl: ["", Validators.required],
        capitalFormControl: ["", Validators.required],
      }),
    });
  }

  ngOnDestroy() {
    this.customerShareService.setCustomer({
      emailID: "",
      firstName: "",
      lastName: "",
      phoneNumber: "",
      dateofBirth: "",
    });
  }
}
