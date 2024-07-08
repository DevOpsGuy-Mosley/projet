import { CustomerInfos, CustomerShareService } from "&app/@shares";
import {
  LifeQuoteProtectaQouteCalcs,
  LifeQuoteProtectaresp,
  LifeQuoteProtectarespReq,
  QuoteReferenceValues,
  SaveLifeQuoteValuesResp,
  SaveProtectaQuoteValuesReq,
} from "&app/agent-modules/models/LifeQuoteCalcProtDS";
import { Errors, Gender } from "&app/agent-modules/models/commonDS";
import { LifequotecalcprotServiceService } from "&app/agent-modules/services/lifequotecalcprot-service.service";
import { CurrencyPipe } from "@angular/common";
import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { QuoteGetquoteSuccesspopupComponent } from "../quote-getquote-successpopup/quote-getquote-successpopup.component";
import { MatDialog } from "@angular/material/dialog";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { EditLeadToCustomerComponent } from "../edit-lead-to-customer/edit-lead-to-customer.component";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { FormateNumbeService } from "&app/@core/services/formte-number.service";

@Component({
  selector: "app-quote-getquote-protecta-viewquote",
  templateUrl: "./quote-getquote-protecta-viewquote.component.html",
  styleUrls: ["./quote-getquote-protecta-viewquote.component.scss"],
})
export class QuoteGetquoteProtectaViewquoteComponent implements OnInit {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();

  isSubmitedLoading = false;

  @Input() quoteProtectaForms: FormGroup;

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

  customer: CustomerInfos;

  constructor(
    private lifequotecalcprotservice: LifequotecalcprotServiceService,
    private currencypipe: CurrencyPipe,
    private customerShareService: CustomerShareService,
    private dialog: MatDialog,
    private customerServiceService: CustomerServiceService,
    private basicLoaderService: BasicLoaderService,
    private formateNumbeService: FormateNumbeService,
  ) {}

  ngOnInit() {
    this.getCustomerSubscript();
  }
  getCustomerSubscript() {
    this.customerShareService.getCustomer().subscribe((currentCustomer) => {
      this.customer = currentCustomer;
    });
  }

  saveQuote() {
    setTimeout(async () => {
      this.lifeQuoteProtectaresp =
        (await this.lifequotecalcprotservice.getProtSubDetails()) as LifeQuoteProtectaresp;
      let gender = "";
      if (
        this.lifeQuoteProtectaresp.lifeQuoteProtectaQouteCalcsobj.genderType ==
        Gender.Male
      ) {
        gender = "Masculin";
      } else if (
        this.lifeQuoteProtectaresp.lifeQuoteProtectaQouteCalcsobj.genderType ==
        Gender.Female
      ) {
        gender = "Féminin";
      }

      let pdtcode = "";
      if (
        this.lifeQuoteProtectaresp.lifeQuoteProtectaQouteCalcsobj.productcode ==
        11
      ) {
        pdtcode = "AZ Assur Protecta";
      }

      if (
        this.lifeQuoteProtectaresp.lifeQuoteProtectaQouteCalcsobj.prime_annuelle
      ) {
        const cleanedString =
          this.lifeQuoteProtectaresp.lifeQuoteProtectaQouteCalcsobj.prime_annuelle
            .toString()
            .replace(/\./g, "")
            .replace(",", ".");
        this.quoteProtectaForms?.get("protectaViewQuoteForms")?.patchValue(
          {
            premiumFormControl:
              this.formateNumbeService.handleFormateCurrentNumber(
                parseFloat(cleanedString),
              ),
          },
          { emitEvent: false },
        );
      }

      if (
        this.lifeQuoteProtectaresp.lifeQuoteProtectaQouteCalcsobj
          .capital_garanti
      ) {
        const cleanedString =
          this.lifeQuoteProtectaresp.lifeQuoteProtectaQouteCalcsobj.capital_garanti
            .toString()
            .replace(/\./g, "")
            .replace(",", ".");

        this.quoteProtectaForms?.get("protectaViewQuoteForms")?.patchValue(
          {
            capitalFormControl:
              this.formateNumbeService.handleFormateCurrentNumber(
                parseFloat(cleanedString),
              ),
          },
          { emitEvent: false },
        );
      }

      this.quoteProtectaForms?.get("protectaViewQuoteForms")?.patchValue({
        productFormControl: pdtcode,
        genderFormControl: gender,
        ageFormControl:
          this.lifeQuoteProtectaresp.lifeQuoteProtectaQouteCalcsobj.age_act,
      });
    }, 1);

    this.isSubmitedLoading = true;
    this.lifeQuoteProtectaresp =
      this.lifequotecalcprotservice.getProtSubDetails() as LifeQuoteProtectaresp;
    this.saveProtectaQuoteValuesReq.lifeQuoteProtectarespObj =
      this.lifeQuoteProtectaresp;
    this.saveProtectaQuoteValuesReq.customerEmail = this.customer.emailID || "";

    this.isSubmitedLoading = true;
    this.lifeQuoteProtectaresp =
      this.lifequotecalcprotservice.getProtSubDetails() as LifeQuoteProtectaresp;
    this.saveProtectaQuoteValuesReq.lifeQuoteProtectarespObj =
      this.lifeQuoteProtectaresp;

    this.customerServiceService
      .uniqueCustomerEmailValidators(this.customer.emailID)
      .subscribe({
        next: () => {
          const dialogRef = this.dialog.open(EditLeadToCustomerComponent, {
            data: { email: this.customer.emailID },
            width: "50%",
            disableClose: true,
          });
          dialogRef.afterClosed().subscribe((value) => {
            if (value.isUpdateData) {
              this.lifeQuoteCalcProtSave(value?.email);
            }
          });
        },
        error: () => {
          this.lifeQuoteCalcProtSave();
        },
      });
  }

  lifeQuoteCalcProtSave(email?: string) {
    this.saveProtectaQuoteValuesReq.customerEmail = email
      ? email
      : this.customer.emailID;

    this.basicLoaderService.handleBundleLoading(true);
    this.lifequotecalcprotservice
      .LifeQuoteCalcProtSave(this.saveProtectaQuoteValuesReq)
      .subscribe({
        next: (data) => {
          this.basicLoaderService.handleBundleLoading(false);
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
            this.isSubmitedLoading = false;
          }
        },
        error: () => {
          this.basicLoaderService.handleBundleLoading(false);
          this.isSubmitedLoading = false;
        },
      });
  }
}
