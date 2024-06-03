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
import { Component, Input, OnInit } from "@angular/core";
import { FormGroup } from "@angular/forms";
<<<<<<< HEAD:src/src/app/agent-modules/agent-mandataire/quotes/get-quotes/quote-getquote-apa-viewquote/quote-getquote-apa-viewquote.component.ts
=======
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
>>>>>>> a1d6890c (refactor(update-to-15): updated angular 14 to 15):src/src/app/agent-modules/qoutes/getquote/quote-getquote-apa-viewquote/quote-getquote-apa-viewquote.component.ts
import { QuoteGetquoteSuccesspopupComponent } from "../quote-getquote-successpopup/quote-getquote-successpopup.component";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";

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

  newEmail: string;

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
    private customerShareService: CustomerShareService,
    private userService: UserService,
    private _dialogService: DialogService,
    private basicLoaderService: BasicLoaderService,
    private formateNumbeService: FormateNumbeService,
    private quoteServiceService: QuoteServiceService,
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
      console.log(
        "newSimulationEmail",
        this.quoteServiceService.newSimulationEmail,
      );
      this.apaQuoteCalcResp = await this.nonlifeapaservice.getAPASubDetails();
      if (this.apaQuoteCalcResp.premiumPaid) {
        this.quoteApaForms?.get("quoteApaViewFroms")?.patchValue(
          {
            premiumFormControl:
              this.formateNumbeService.handleFormateCurrentNumber(
                this.apaQuoteCalcResp.premiumPaid,
              ),
          },
          { emitEvent: false },
        );
      }

      if (this.apaQuoteCalcResp.deathCapital) {
        this.quoteApaForms?.get("quoteApaViewFroms")?.patchValue(
          {
            deathFormControl:
              this.formateNumbeService.handleFormateCurrentNumber(
                this.apaQuoteCalcResp.deathCapital,
              ),
          },
          { emitEvent: false },
        );
      }

      if (this.apaQuoteCalcResp.disabilityCapital) {
        this.quoteApaForms?.get("quoteApaViewFroms")?.patchValue(
          {
            disabilityFormControl:
              this.formateNumbeService.handleFormateCurrentNumber(
                this.apaQuoteCalcResp.disabilityCapital,
              ),
          },
          { emitEvent: false },
        );
      }

      if (this.apaQuoteCalcResp.medicalFees) {
        this.quoteApaForms?.get("quoteApaViewFroms")?.patchValue(
          {
            medicalFormControl:
              this.formateNumbeService.handleFormateCurrentNumber(
                this.apaQuoteCalcResp.medicalFees,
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

    this.saveApaQuoteCalcValuesReq.customerEmail =
      this.quoteServiceService.newSimulationEmail ?? this.customer.emailID;
    this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.customerEmail =
      this.quoteServiceService.newSimulationEmail ?? this.customer.emailID;

    this.NonLifeQuoteCalcApaSave();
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
            this.quoteServiceService.newSimulationEmail = undefined;
            this.basicLoaderService.handleBundleLoading(false);
            this._dialogService.showDialog(QuoteGetquoteSuccesspopupComponent);
          }
        },
        error: () => {
          this.isSubmitedLoading = false;
          this.basicLoaderService.handleBundleLoading(false);
        },
      });
  }
}
