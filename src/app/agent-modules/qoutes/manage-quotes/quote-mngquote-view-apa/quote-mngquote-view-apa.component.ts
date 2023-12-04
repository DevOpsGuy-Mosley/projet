import {
  InputsAPA,
  ApaQuoteCalcReq,
  TarificateurAPA,
  SaveApaQuoteCalcValuesReq,
} from "&app/agent-modules/models/NonLifeQuoteDs";
import { ViewapaQuoteResp } from "&app/agent-modules/models/QuotesDS";
import { Errors } from "&app/agent-modules/models/commonDS";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { CurrencyPipe, DatePipe } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";

@Component({
  selector: "app-quote-mngquote-view-apa",
  templateUrl: "./quote-mngquote-view-apa.component.html",
  styleUrls: ["./quote-mngquote-view-apa.component.scss"],
  providers: [DatePipe],
})
export class QuoteMngquoteViewApaComponent implements OnInit {
  errors: Errors = {
    errorrCode: "",
    actualError: "",
    errorrTitle: "",
    errorrMessage: "",
  };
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
  viewapaQuoteResp: ViewapaQuoteResp = {
    productcode: "",
    plancode: "",
    apaquoteValuesObj: this.saveApaQuoteCalcValuesReq,
    apistatus: false,
    apiErrorDtls: this.errors,
    quoteid: "",
  };
  myFormAPAViewQuote = this.formBuilder.group({
    productFormControl: new FormControl({ value: "", disabled: true }),
    premiumFormControl: new FormControl({ value: "", disabled: true }),
    deathFormControl: new FormControl({ value: "", disabled: true }),
    disabilityFormControl: new FormControl({ value: "", disabled: true }),
    medicalFormControl: new FormControl({ value: "", disabled: true }),
    effdateFormControl: new FormControl({ value: "", disabled: true }),
    enddateFormControl: new FormControl({ value: "", disabled: true }),
  });

  constructor(
    private datePipe: DatePipe,
    private formBuilder: FormBuilder,
    private quoteservice: QuoteServiceService,
    private currencypipe: CurrencyPipe
  ) {}

  ngOnInit() {
    this.viewapaQuoteResp = this.quoteservice.getApaQuoteDetails()!;

    console.log(this.viewapaQuoteResp);

    if (
      this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.premiumPaid
    ) {
      this.myFormAPAViewQuote.patchValue(
        {
          premiumFormControl: this.currencypipe.transform(
            this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.premiumPaid
              .toString()
              .replace(/\D/g, "")
              .replace(/^ +/, ""),
            "CAD",
            "",
            "1.0-0",
            "fr"
          ),
        },
        { emitEvent: false }
      );
    }

    if (
      this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.deathCapital
    ) {
      this.myFormAPAViewQuote.patchValue(
        {
          deathFormControl: this.currencypipe.transform(
            this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.deathCapital
              .toString()
              .replace(/\D/g, "")
              .replace(/^ +/, ""),
            "CAD",
            "",
            "1.0-0",
            "fr"
          ),
        },
        { emitEvent: false }
      );
    }

    if (
      this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj
        .disabilityCapital
    ) {
      this.myFormAPAViewQuote.patchValue(
        {
          disabilityFormControl: this.currencypipe.transform(
            this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.disabilityCapital
              .toString()
              .replace(/\D/g, "")
              .replace(/^ +/, ""),
            "CAD",
            "",
            "1.0-0",
            "fr"
          ),
        },
        { emitEvent: false }
      );
    }

    if (
      this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.medicalFees
    ) {
      this.myFormAPAViewQuote.patchValue(
        {
          medicalFormControl: this.currencypipe.transform(
            this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.medicalFees
              .toString()
              .replace(/\D/g, "")
              .replace(/^ +/, ""),
            "CAD",
            "",
            "1.0-0",
            "fr"
          ),
        },
        { emitEvent: false }
      );
    }

    if (
      this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.effectiveDate
    ) {
      this.myFormAPAViewQuote.patchValue({
        effdateFormControl: this.datePipe.transform(
          this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj
            .effectiveDate,
          "dd-MM-yyyy"
        ),
      });
    }
    if (this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.endDate) {
      this.myFormAPAViewQuote.patchValue({
        enddateFormControl: this.datePipe.transform(
          this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.endDate,
          "dd-MM-yyyy"
        ),
      });
    }

    this.myFormAPAViewQuote.patchValue({
      productFormControl: "AZ APA",
      // premiumFormControl: this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.premiumPaid,
      // deathFormControl: this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.deathCapital,
      // disabilityFormControl: this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.disabilityCapital,
      // medicalFormControl:this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.medicalFees,
      // effdateFormControl: this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.effectiveDate,
      // enddateFormControl: this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.endDate
    });
  }
}
