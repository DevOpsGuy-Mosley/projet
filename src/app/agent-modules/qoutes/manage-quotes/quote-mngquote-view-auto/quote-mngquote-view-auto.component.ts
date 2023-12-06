import {
  InputsMotor,
  GarantiesSelected,
  AsstandEqSelected,
  ViewAutoQuoteResp,
} from "&app/agent-modules/models/NonLifeQuoteDs";
import { Errors } from "&app/agent-modules/models/commonDS";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";

@Component({
  selector: "app-quote-mngquote-view-auto",
  templateUrl: "./quote-mngquote-view-auto.component.html",
  styleUrls: ["./quote-mngquote-view-auto.component.scss"],
})
export class QuoteMngquoteViewAutoComponent implements OnInit {
  autoCalculation = false;
  totalAmount = 0;

  slctedSubscrptionRadioBtn: string;
  slctedAssitanceRadioBtn: string;

  inptsMotor: InputsMotor = {
    profession: "",
    energie: "",
    motorPower: "",
    legalQuality: "",
    dmc: "",
    valeurNeuve: 0,
    valeurVenale: 0,
    numberSeats: 0,
    typeClient: "",
    seniority: "",
    periodicity: 0,
    effectiveDate: "",
    authorClaim: "",
  };
  garantiesSelected: GarantiesSelected = {
    publicliability: false,
    defenseandAppeals: false,
    fire: false,
    theft: false,
    brokenGlass: false,
    sDAccessoryFlight: false,
    anticipatedAppeal: false,
    aFPTwin: false,
    damageFromAccidents: false,
  };
  asstandEqSelected: AsstandEqSelected = {
    vehiclEquilant: false,
    replacemnetVehicle: false,
    conventionalValue: false,
    asstnceSelectedType: 0,
  };
  errors: Errors = {
    errorrCode: "",
    actualError: "",
    errorrTitle: "",
    errorrMessage: "",
  };

  viewAutoQuoteResp: ViewAutoQuoteResp = {
    plancode: 0,
    totalPayPremium: 0,
    inputsMotor: this.inptsMotor,
    selectedGaranties: this.garantiesSelected,
    selectedAsstandEq: this.asstandEqSelected,
    apistatus: false,
    apiErrorDtls: this.errors,
    formulatype: 0,
  };

  autoQuoteresp: string;
  publicliability: boolean;
  defenseandAppeals: boolean;
  fire: boolean;
  theft: boolean;
  brokenGlass: boolean;
  sDAccessoryFlight: boolean;
  anticipatedAppeal: boolean;
  aFPTwin: boolean;
  damageFromAccidents: boolean;
  conventionalValue: boolean;
  replacemnetVehicle: boolean;

  FGviewAutoQuote = this.formBuilder.group({
    radSubscriptionmodl: new FormControl({ value: "", disabled: true }),
    radAssistanceType: new FormControl({ value: "", disabled: true }),
  });

  constructor(
    private quoteservice: QuoteServiceService,
    private formBuilder: FormBuilder
  ) {}

  ngOnInit() {
    this.viewAutoQuoteResp =
      this.quoteservice.getAutoQuoteDetails() as ViewAutoQuoteResp;
    if (this.viewAutoQuoteResp.formulatype == 0) {
      this.FGviewAutoQuote.patchValue({
        radSubscriptionmodl: "All Risk",
      });
    } else if (this.viewAutoQuoteResp.formulatype == 1) {
      this.FGviewAutoQuote.patchValue({
        radSubscriptionmodl: "Simple Third Party",
      });
    } else if (this.viewAutoQuoteResp.formulatype == 2) {
      this.FGviewAutoQuote.patchValue({
        radSubscriptionmodl: "Third Party Full",
      });
    }
    this.totalAmount = this.viewAutoQuoteResp.totalPayPremium;
    this.publicliability =
      this.viewAutoQuoteResp.selectedGaranties.publicliability;
    this.defenseandAppeals =
      this.viewAutoQuoteResp.selectedGaranties.defenseandAppeals;
    this.fire = this.viewAutoQuoteResp.selectedGaranties.fire;
    this.theft = this.viewAutoQuoteResp.selectedGaranties.theft;
    this.brokenGlass = this.viewAutoQuoteResp.selectedGaranties.brokenGlass;
    this.sDAccessoryFlight =
      this.viewAutoQuoteResp.selectedGaranties.sDAccessoryFlight;
    this.anticipatedAppeal =
      this.viewAutoQuoteResp.selectedGaranties.anticipatedAppeal;
    this.aFPTwin = this.viewAutoQuoteResp.selectedGaranties.aFPTwin;
    this.damageFromAccidents =
      this.viewAutoQuoteResp.selectedGaranties.damageFromAccidents;
    this.conventionalValue =
      this.viewAutoQuoteResp.selectedAsstandEq.conventionalValue;
    this.replacemnetVehicle =
      this.viewAutoQuoteResp.selectedAsstandEq.replacemnetVehicle;

    if (this.viewAutoQuoteResp.selectedAsstandEq.asstnceSelectedType == 0) {
      this.FGviewAutoQuote.patchValue({
        radAssistanceType: "Rescue",
      });
    } else if (
      this.viewAutoQuoteResp.selectedAsstandEq.asstnceSelectedType == 1
    ) {
      this.FGviewAutoQuote.patchValue({
        radAssistanceType: "Oxygen",
      });
    } else if (
      this.viewAutoQuoteResp.selectedAsstandEq.asstnceSelectedType == 2
    ) {
      this.FGviewAutoQuote.patchValue({
        radAssistanceType: "Zen",
      });
    } else if (
      this.viewAutoQuoteResp.selectedAsstandEq.asstnceSelectedType == 3
    ) {
      this.FGviewAutoQuote.patchValue({
        radAssistanceType: "Relax",
      });
    }
  }
}
