import { DatePipe } from "@angular/common";
import {
  Component,
  EventEmitter,
  Inject,
  Input,
  OnDestroy,
  OnInit,
  Output,
} from "@angular/core";
import { FormGroup } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { QuoteGetquoteProtectaViewquoteComponent } from "../quote-getquote-protecta-viewquote/quote-getquote-protecta-viewquote.component";
import {
  LifeQuoteProtectarespReq,
  LifeQuoteProtectaresp,
} from "&app/agent-modules/models/LifeQuoteCalcProtDS";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LifequotecalcprotServiceService } from "&app/agent-modules/services/lifequotecalcprot-service.service";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";

@Component({
  selector: "app-quote-getquote-protecta-subscription",
  templateUrl: "./quote-getquote-protecta-subscription.component.html",
  styleUrls: ["./quote-getquote-protecta-subscription.component.scss"],
  providers: [DatePipe, ValidateDateOfBirthService],
})
export class QuoteGetquoteProtectaSubscriptionComponent
  implements OnInit, OnDestroy
{
  @Output() aftersubmit: EventEmitter<LifeQuoteProtectaresp> =
    new EventEmitter<LifeQuoteProtectaresp>();
  @Input()
  load: QuoteGetquoteProtectaViewquoteComponent;

  @Input() quoteProtectaForms: FormGroup;

  hideRequired = "true";
  maxDate1: Date = new Date();
  isSubmitedLoading = false;

  lifeQuoteProtectarespReq: LifeQuoteProtectarespReq = {
    agentId: 0,
    genderType: 0,
    capital_garanti: 0,
    dob: "",
  };
  customerdob = "";
  customdob: string;
  dobcustomer = false;

  dobfounddobFormControl = false;
  lifeQuoteProtectaresp: LifeQuoteProtectaresp;
  dobform: boolean;

  protectaSubscriptionFroms: FormGroup;

  constructor(
    private CustomerService: CustomerServiceService,
    private lifequotecalcprotservice: LifequotecalcprotServiceService,
    private datepipe: DatePipe,
    private dateAdapter: DateAdapter<Date>,
    public validateDateOfBirthService: ValidateDateOfBirthService,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this._locale = "fr";
    this._adapter.setLocale(this._locale);
  }

  ngOnInit() {
    this._locale = "fr";
    this._adapter.setLocale(this._locale);
    this.protectaSubscriptionFroms = this.quoteProtectaForms?.get(
      "protectaSubscriptionFroms",
    ) as FormGroup;
    if (this.CustomerService.getnavigation === "lead") {
      if (
        this.CustomerService.getLeadDob() === null ||
        this.CustomerService.getLeadDob() === ""
      ) {
        this.dobfounddobFormControl = false;
      } else {
        this.dobfounddobFormControl = true;
        this.quoteProtectaForms?.get("protectaSubscriptionFroms")?.patchValue({
          dobFormControl: this.customdob,
        });
      }
    } else if (this.CustomerService.getnavigation === "czone") {
      this.customerdob = this.CustomerService.getDob();
      if (this.customerdob != null) {
        this.customdob = this.datepipe.transform(
          this.customerdob,
          "dd-MM-yyyy",
        ) as string;
        this.dobfounddobFormControl = true;
        this.quoteProtectaForms?.get("protectaSubscriptionFroms")?.patchValue({
          dobFormControl: this.customdob,
        });
      } else {
        this.dobfounddobFormControl = false;
      }
    } else {
      this.dobfounddobFormControl = false;
      this.quoteProtectaForms?.get("protectaSubscriptionFroms")?.patchValue({
        dobFormControl: "",
      });
    }

    const maxDate1 = new Date();
    this.maxDate1.setFullYear(maxDate1.getFullYear() - 18);
  }

  get initialContributionErrors() {
    const protectaSubscriptionForms = this.quoteProtectaForms.controls
      .protectaSubscriptionForms as FormGroup;

    const field = protectaSubscriptionForms?.controls?.initcontrbtnFormControl;

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      } else if (field?.errors?.["hasUppercase"]) {
        return "value_between_10-7lakh";
      }
    }
    return;
  }

  onSubmit() {
    this.isSubmitedLoading = true;
    const protectaSubscriptionFromsVAlue =
      this.quoteProtectaForms.value.protectaSubscriptionForms;
    const genderType =
      protectaSubscriptionFromsVAlue.gender1FormControl === "Male" ? 0 : 1;

    const berthOfDate = protectaSubscriptionFromsVAlue.dobFormControl;

    const initcontrbtnFormControl =
      protectaSubscriptionFromsVAlue.initcontrbtnFormControl;

    if (protectaSubscriptionFromsVAlue.gender1FormControl === "Female") {
      this.lifeQuoteProtectarespReq.genderType = 1;
    } else if (protectaSubscriptionFromsVAlue.gender1FormControl === "Male") {
      this.lifeQuoteProtectarespReq.genderType = 0;
    }
    this.lifeQuoteProtectarespReq.capital_garanti =
      initcontrbtnFormControl.replace(/[^0-9]+/g, "");

    this.lifeQuoteProtectarespReq.dob =
      this.datepipe.transform(berthOfDate, "yyyy-MM-dd") || "";

    const protectaData = {
      agentId: 0,
      genderType: genderType,
      capital_garanti: Number(initcontrbtnFormControl),
      dob: this.datepipe.transform(berthOfDate, "yyyy-MM-dd") || "",
    };

    this.lifequotecalcprotservice.LifeQuoteCalcProt(protectaData).subscribe({
      next: (data) => {
        this.isSubmitedLoading = false;
        this.lifeQuoteProtectaresp = data;
        if (this.lifeQuoteProtectaresp.apiStatus) {
          this.lifequotecalcprotservice.setProtSubDetails(
            this.lifeQuoteProtectaresp,
          );
          this.aftersubmit.emit(data);
        }
      },
      error: () => {
        this.isSubmitedLoading = false;
      },
    });
  }

  ngOnDestroy() {
    this.CustomerService.setnavigatio("getquote");
  }
}
