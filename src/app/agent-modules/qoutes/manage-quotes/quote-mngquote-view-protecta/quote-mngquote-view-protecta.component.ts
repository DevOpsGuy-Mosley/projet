import { QuoteReferenceValues } from "&app/agent-modules/models/LifeQuoteCalcDS";
import {
  LifeQuoteProtectarespReq,
  LifeQuoteProtectaQouteCalcs,
  LifeQuoteProtectaresp,
} from "&app/agent-modules/models/LifeQuoteCalcProtDS";
import { ViewprotectaQuoteResp } from "&app/agent-modules/models/QuotesDS";
import { Errors, Gender } from "&app/agent-modules/models/commonDS";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { CurrencyPipe } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";

@Component({
  selector: "app-quote-mngquote-view-protecta",
  templateUrl: "./quote-mngquote-view-protecta.component.html",
  styleUrls: ["./quote-mngquote-view-protecta.component.scss"],
})
export class QuoteMngquoteViewProtectaComponent implements OnInit {
  errors: Errors = {
    errorrCode: "",
    actualError: "",
    errorrTitle: "",
    errorrMessage: "",
  };
  lifeQuoteProtectarespReq: LifeQuoteProtectarespReq = {
    agentId: 0,
    genderType: 0,
    capital_garanti: 0,
    dob: "",
  };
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
  lifeQuoteProtectaresp: LifeQuoteProtectaresp = {
    apiStatus: false,
    lifeQuoteProtectaQouteCalcsobj: this.lifeQuoteProtectaQouteCalcs,
    lifeQuoteProtectarespReqObj: this.lifeQuoteProtectarespReq,
    apiErrorDtls: this.errors,
  };
  viewprotectaQuoteResp: ViewprotectaQuoteResp = {
    productcode: "",
    plancode: "",
    protectaCalcObjresp: this.lifeQuoteProtectaresp,
    apistatus: false,
    apiErrorDtls: this.errors,
  };

  myFormProtectaViewQuote = this.formBuilder.group({
    productFormControl: new FormControl({ value: "", disabled: true }),
    genderFormControl: new FormControl({ value: "", disabled: true }),
    ageFormControl: new FormControl({ value: "", disabled: true }),
    premiumFormControl: new FormControl({ value: "", disabled: true }),
    capitalFormControl: new FormControl({ value: "", disabled: true }),
  });

  constructor(
    private formBuilder: FormBuilder,
    private quoteservice: QuoteServiceService,
    private currencypipe: CurrencyPipe
  ) {}

  ngOnInit() {
    this.viewprotectaQuoteResp =
      this.quoteservice.getProtectaQuoteDetails() as ViewprotectaQuoteResp;

    let gender = "";
    if (
      this.viewprotectaQuoteResp.protectaCalcObjresp
        .lifeQuoteProtectaQouteCalcsobj.genderType == Gender.Male
    ) {
      gender = "Masculin";
    } else if (
      this.viewprotectaQuoteResp.protectaCalcObjresp
        .lifeQuoteProtectaQouteCalcsobj.genderType == Gender.Female
    ) {
      gender = "Féminin";
    }

    let pdtcode = "";
    if (
      this.viewprotectaQuoteResp.protectaCalcObjresp
        .lifeQuoteProtectaQouteCalcsobj.productcode == 11
    ) {
      pdtcode = "AZ Assur Protecta";
    }

    if (
      this.viewprotectaQuoteResp.protectaCalcObjresp
        .lifeQuoteProtectaQouteCalcsobj.prime_annuelle
    ) {
      this.myFormProtectaViewQuote.patchValue(
        {
          premiumFormControl: this.currencypipe.transform(
            this.viewprotectaQuoteResp.protectaCalcObjresp.lifeQuoteProtectaQouteCalcsobj.prime_annuelle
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
      this.viewprotectaQuoteResp.protectaCalcObjresp
        .lifeQuoteProtectaQouteCalcsobj.capital_garanti
    ) {
      this.myFormProtectaViewQuote.patchValue(
        {
          capitalFormControl: this.currencypipe.transform(
            this.viewprotectaQuoteResp.protectaCalcObjresp.lifeQuoteProtectaQouteCalcsobj.capital_garanti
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

    this.myFormProtectaViewQuote.patchValue({
      productFormControl: pdtcode,
      genderFormControl: gender,
      ageFormControl:
        this.viewprotectaQuoteResp.protectaCalcObjresp
          .lifeQuoteProtectaQouteCalcsobj.age_act,
      // premiumFormControl:this.viewprotectaQuoteResp.protectaCalcObjresp.lifeQuoteProtectaQouteCalcsobj.prime_annuelle,
      // capitalFormControl:this.viewprotectaQuoteResp.protectaCalcObjresp.lifeQuoteProtectaQouteCalcsobj.capital_garanti
    });
  }
}
