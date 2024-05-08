import { UserService } from "&app/@core/services/user-service";
import { CustomerInfos, CustomerShareService, UserModule } from "&app/@shares";
import {
  InputsAPA,
  ApaQuoteCalcReq,
  ApaQuoteCalcResp,
  TarificateurAPA,
  SaveApaQuoteCalcValuesReq,
  SaveApaQuoteCalcValuesResp,
} from "&app/agent-modules/models/NonLifeQuoteDs";
import { NonlifequotecalcapaServiceService } from "&app/agent-modules/services/nonlifequotecalcapa-service.service";
import { CurrencyPipe } from "@angular/common";
import { Component, Input, OnInit } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { QuoteGetquoteSuccesspopupComponent } from "../quote-getquote-successpopup/quote-getquote-successpopup.component";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { EditLeadToCustomerComponent } from "../edit-lead-to-customer/edit-lead-to-customer.component";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";

@Component({
  selector: "app-quote-getquote-apa-viewquote",
  templateUrl: "./quote-getquote-apa-viewquote.component.html",
  styleUrls: ["./quote-getquote-apa-viewquote.component.scss"],
})
export class QuoteGetquoteApaViewquoteComponent implements OnInit {
  inputsAPA: InputsAPA = {
    categorySP: 0,
    deathCapital: 0,
    disabilityCapital: 0,
    medicalFees: 0,
    email: "",
    effectiveDate: "",
    mainActivity: "",
    sportPratice: false,
    manualWork: false,
    historiqueCouverture: false,
    resiliationContrat: false,
    raisonresiliation: "",
    dateofBirth: "",
  };

  apaQuoteCalcReq: ApaQuoteCalcReq = {
    customerEmail: "",
    agentEmail: "",
    inputsAPAObj: this.inputsAPA,
  };

  tarificateurAPA: TarificateurAPA = {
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

  saveApaQuoteCalcValuesReq: SaveApaQuoteCalcValuesReq = {
    customerEmail: "",
    tarificateurAPAObj: this.tarificateurAPA,
    apaQuoteCalcReqObj: this.apaQuoteCalcReq,
  };

  saveApaQuoteCalcValuesResp: SaveApaQuoteCalcValuesResp;

  agentDtls: UserModule;
  customer: CustomerInfos;
  apaQuoteCalcResp: ApaQuoteCalcResp;
  @Input() quoteApaForms: FormGroup;
  isSubmitedLoading = false;

  constructor(
    private nonlifeapaservice: NonlifequotecalcapaServiceService,
    private currencypipe: CurrencyPipe,
    private customerShareService: CustomerShareService,
    private userService: UserService,
    private dialog: MatDialog,
    private customerServiceService: CustomerServiceService,
    private basicLoaderService: BasicLoaderService,
  ) {}

  ngOnInit() {
    this.agentDtls = this.userService.getUserInfos();
    this.getCustomerSubscript();
  }

  getCustomerSubscript() {
    this.customerShareService.getCustomer().subscribe((currentCustomer) => {
      this.customer = currentCustomer;
    });
  }

  onView() {
    setTimeout(async () => {
      this.apaQuoteCalcResp = await this.nonlifeapaservice.getAPASubDetails();

      if (this.apaQuoteCalcResp.premiumPaid) {
        this.quoteApaForms?.get("quoteApaViewFroms")?.patchValue(
          {
            premiumFormControl: this.currencypipe.transform(
              this.apaQuoteCalcResp.premiumPaid
                .toString()
                .replace(/\D/g, "")
                .replace(/^ +/, ""),
              "CAD",
              "",
              "1.0-0",
              "fr",
            ),
          },
          { emitEvent: false },
        );
      }

      if (this.apaQuoteCalcResp.deathCapital) {
        this.quoteApaForms?.get("quoteApaViewFroms")?.patchValue(
          {
            deathFormControl: this.currencypipe.transform(
              this.apaQuoteCalcResp.deathCapital
                .toString()
                .replace(/\D/g, "")
                .replace(/^ +/, ""),
              "CAD",
              "",
              "1.0-0",
              "fr",
            ),
          },
          { emitEvent: false },
        );
      }

      if (this.apaQuoteCalcResp.disabilityCapital) {
        this.quoteApaForms?.get("quoteApaViewFroms")?.patchValue(
          {
            disabilityFormControl: this.currencypipe.transform(
              this.apaQuoteCalcResp.disabilityCapital
                .toString()
                .replace(/\D/g, "")
                .replace(/^ +/, ""),
              "CAD",
              "",
              "1.0-0",
              "fr",
            ),
          },
          { emitEvent: false },
        );
      }

      if (this.apaQuoteCalcResp.medicalFees) {
        this.quoteApaForms?.get("quoteApaViewFroms")?.patchValue(
          {
            medicalFormControl: this.currencypipe.transform(
              this.apaQuoteCalcResp.medicalFees
                .toString()
                .replace(/\D/g, "")
                .replace(/^ +/, ""),
              "CAD",
              "",
              "1.0-0",
              "fr",
            ),
          },
          { emitEvent: false },
        );
      }

      this.quoteApaForms?.get("quoteApaViewFroms")?.patchValue({
        productFormControl: "AZ APA",
        effdateFormControl: this.apaQuoteCalcResp.effectiveDate,
        enddateFormControl: this.apaQuoteCalcResp.endDate,
      });
    }, 1);
  }

  saveQuote() {
    this.saveApaQuoteCalcValuesReq = this.nonlifeapaservice.getSaveQuote();
    this.apaQuoteCalcResp = this.nonlifeapaservice.getAPASubDetails();
    this.saveApaQuoteCalcValuesReq.tarificateurAPAObj = this.apaQuoteCalcResp;
    this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.agentEmail =
      this.agentDtls.nameid;

    this.saveApaQuoteCalcValuesReq.customerEmail = this.customer.emailID || "";
    this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.customerEmail =
      this.customer.emailID || "";

    this.customerServiceService
      .uniqueCustomerEmailValidators(this.customer.emailID)
      .subscribe({
        next: () => {
          this.isSubmitedLoading = false;
          this.dialog.open(EditLeadToCustomerComponent, {
            data: { email: this.customer.emailID },
            width: "50%",
            disableClose: true,
          });
        },
        error: () => {
          this.isSubmitedLoading = false;
          this.NonLifeQuoteCalcApaSave();
        },
      });
  }

  NonLifeQuoteCalcApaSave() {
    this.isSubmitedLoading = true;
    this.basicLoaderService.handleBundleLoading(true);
    this.nonlifeapaservice
      .NonLifeQuoteCalcApaSave(this.saveApaQuoteCalcValuesReq)
      .subscribe({
        next: (data) => {
          this.saveApaQuoteCalcValuesResp = data;

          if (this.saveApaQuoteCalcValuesResp.apiStatus) {
            this.customerShareService.setCustomer({
              emailID: "",
              firstName: "",
              lastName: "",
              phoneNumber: "",
              dateofBirth: "",
            });
            this.isSubmitedLoading = false;
            this.basicLoaderService.handleBundleLoading(false);
            this.dialog.open(QuoteGetquoteSuccesspopupComponent);
          }
        },
        error: () => {
          this.isSubmitedLoading = false;
          this.basicLoaderService.handleBundleLoading(false);
        },
      });
  }
}
