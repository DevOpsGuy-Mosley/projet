import { handleMedicalExpensesCaculate } from "&app/@core/utils/handleMedicalExpensesCaculate";
import {
  InputsAPA,
  ApaQuoteCalcReq,
  ApaQuoteCalcResp,
  MEDICAL_EXPENSE,
} from "&app/agent-modules/models/NonLifeQuoteDs";
import { ViewapaQuoteResp } from "&app/agent-modules/models/QuotesDS";
import {
  BuypolicyDocuments,
  ApaUnderwriter,
  Payment,
  InputApa,
  GetPolicyContractnoApaReq,
} from "&app/agent-modules/models/subscriptionDS";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { CurrencyPipe } from "@angular/common";
import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-quote-mngquote-buy-apa-contdtls",
  templateUrl: "./quote-mngquote-buy-apa-contdtls.component.html",
  styleUrls: ["./quote-mngquote-buy-apa-contdtls.component.scss"],
})
export class QuoteMngquoteBuyApaContdtlsComponent implements OnInit {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Input() quoteApaSteperForms: FormGroup;

  hideRequired = true;
  buypolicyDocuments: BuypolicyDocuments = {
    files: [],
    sign: "",
  };
  apaUnderwriter: ApaUnderwriter = {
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

  payment: Payment = {
    paymentID: "",
    amount: 0,
    date: "",
    status: "",
    channelCode: "",
  };

  inputApa: InputApa = {
    email: "",
    payment: this.payment,
    apaUnderwriter: this.apaUnderwriter,
    sign: "",
    typeBeneficiaire: "",
    beneficiaries: [],
    codeAgent: "",
  };

  apinamerq: GetPolicyContractnoApaReq = {
    customerEmail: "",
    productCode: "",
    subscriptionProductType: 0,
    buypolicyDocuments: this.buypolicyDocuments,
    inputAPA: this.inputApa,
    quoteid: "",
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

  apaQuoteCalcResp: ApaQuoteCalcResp;

  viewapaQuoteResp: ViewapaQuoteResp;

  constructor(
    private quoteservice: QuoteServiceService,
    private currencypipe: CurrencyPipe
  ) {}

  ngOnInit() {
    this.viewapaQuoteResp =
      this.quoteservice.getApaQuoteDetails() as ViewapaQuoteResp;
    this.handleInitialContractInfoForms();
  }

  handleInitialContractInfoForms() {
    let manualwork = "";
    if (
      this.viewapaQuoteResp?.apaquoteValuesObj?.apaQuoteCalcReqObj?.inputsAPAObj
        .manualWork == false
    ) {
      manualwork = "No";
    }
    if (
      this.viewapaQuoteResp?.apaquoteValuesObj?.apaQuoteCalcReqObj?.inputsAPAObj
        .manualWork == true
    ) {
      manualwork = "Yes";
    }

    if (
      this.viewapaQuoteResp?.apaquoteValuesObj?.tarificateurAPAObj?.premiumPaid
    ) {
      this.quoteApaSteperForms.get("contractInfoForms")?.patchValue(
        {
          amtFormControl: this.currencypipe.transform(
            this.viewapaQuoteResp?.apaquoteValuesObj?.tarificateurAPAObj?.premiumPaid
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
      this.viewapaQuoteResp?.apaquoteValuesObj?.tarificateurAPAObj?.deathCapital
    ) {
      this.quoteApaSteperForms.get("contractInfoForms")?.patchValue(
        {
          deathFormControl: this.currencypipe.transform(
            this.viewapaQuoteResp?.apaquoteValuesObj?.tarificateurAPAObj?.deathCapital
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
      this.viewapaQuoteResp?.apaquoteValuesObj?.tarificateurAPAObj
        .disabilityCapital
    ) {
      this.quoteApaSteperForms.get("contractInfoForms")?.patchValue(
        {
          disabilityFormControl: this.currencypipe.transform(
            this.viewapaQuoteResp?.apaquoteValuesObj?.tarificateurAPAObj?.disabilityCapital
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
      this.viewapaQuoteResp?.apaquoteValuesObj?.tarificateurAPAObj?.deathPremium
    ) {
      this.quoteApaSteperForms.get("contractInfoForms")?.patchValue(
        {
          totcostFormControl: this.currencypipe.transform(
            this.viewapaQuoteResp?.apaquoteValuesObj?.tarificateurAPAObj?.deathPremium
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

    this.quoteApaSteperForms.get("contractInfoForms")?.patchValue({
      actFormControl:
        this.viewapaQuoteResp?.apaquoteValuesObj?.apaQuoteCalcReqObj
          ?.inputsAPAObj.mainActivity,
      manualworkFormControl: manualwork,
      effdateFormControl:
        this.viewapaQuoteResp?.apaquoteValuesObj?.tarificateurAPAObj
          ?.effectiveDate,
      duedateFormControl:
        this.viewapaQuoteResp?.apaquoteValuesObj?.tarificateurAPAObj?.endDate,
    });
  }

  onDeathMontChange(deathMontValue: string) {
    const deathMontValueToNumber = Number(deathMontValue);

    const medicalExpensesCaculateValue = handleMedicalExpensesCaculate(
      deathMontValueToNumber,
      MEDICAL_EXPENSE.PERCENTAGE
    );

    this.quoteApaSteperForms.get("contractInfoForms")?.patchValue({
      disabilityFormControl: this.currencypipe.transform(
        deathMontValue.toString().replace(/\D/g, "").replace(/^ +/, ""),
        "CAD",
        "",
        "1.0-0",
        "fr"
      ),
    });

    if (deathMontValueToNumber >= MEDICAL_EXPENSE.MAX_AMOUNT) {
      this.quoteApaSteperForms.get("contractInfoForms")?.patchValue({
        totcostFormControl: this.currencypipe.transform(
          MEDICAL_EXPENSE.MAX_AMOUNT.toString()
            .replace(/\D/g, "")
            .replace(/^ +/, ""),
          "CAD",
          "",
          "1.0-0",
          "fr"
        ),
      });
    } else {
      this.quoteApaSteperForms.get("contractInfoForms")?.patchValue({
        totcostFormControl: this.currencypipe.transform(
          medicalExpensesCaculateValue
            .toString()
            .replace(/\D/g, "")
            .replace(/^ +/, ""),
          "CAD",
          "",
          "1.0-0",
          "fr"
        ),
      });
    }
  }
}
