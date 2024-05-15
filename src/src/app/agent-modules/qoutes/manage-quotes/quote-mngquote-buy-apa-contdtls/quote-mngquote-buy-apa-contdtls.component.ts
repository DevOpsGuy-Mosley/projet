import { formatMount } from "&app/@core/utils/formatMount";
import { handleMedicalExpensesCaculate } from "&app/@core/utils/handleMedicalExpensesCaculate";
import { translateCalendar } from "&app/@core/utils/translate-calendar";
import {
  ApaQuoteCalcReq,
  ApaQuoteCalcResp,
  MEDICAL_EXPENSE,
} from "&app/agent-modules/models/NonLifeQuoteDs";
import { ViewapaQuoteResp } from "&app/agent-modules/models/QuotesDS";

import {
  AfterViewInit,
  Component,
  EventEmitter,
  Inject,
  Input,
  Output,
} from "@angular/core";
import { FormGroup } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";

@Component({
  selector: "app-quote-mngquote-buy-apa-contdtls",
  templateUrl: "./quote-mngquote-buy-apa-contdtls.component.html",
  styleUrls: ["./quote-mngquote-buy-apa-contdtls.component.scss"],
})
export class QuoteMngquoteBuyApaContdtlsComponent implements AfterViewInit {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Input() quoteApaSteperForms: FormGroup;
  @Input() viewapaQuoteResp: ViewapaQuoteResp;
  hideRequired = true;

  apaQuoteCalcReq: ApaQuoteCalcReq;
  apaQuoteCalcResp: ApaQuoteCalcResp;

  constructor(
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    translateCalendar(this._locale, this._adapter);
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      console.log("viewapaQuoteResp", this.viewapaQuoteResp);
      this.handleInitialContractInfoForms();
    }, 20000);
  }

  handleInitialContractInfoForms() {
    const { apaquoteValuesObj } = this.viewapaQuoteResp;
    const { tarificateurAPAObj } = apaquoteValuesObj;
    const { inputsAPAObj } = apaquoteValuesObj.apaQuoteCalcReqObj;
    const manualwork = inputsAPAObj.manualWork ? "Yes" : "No";
    this.quoteApaSteperForms?.get("contractInfoForms")?.patchValue({
      amtFormControl: formatMount(tarificateurAPAObj?.premiumPaid) ?? "",
      deathFormControl: formatMount(tarificateurAPAObj?.deathCapital) ?? "",
      disabilityFormControl:
        formatMount(tarificateurAPAObj?.disabilityCapital) ?? "",
      totcostFormControl: formatMount(tarificateurAPAObj?.deathPremium) ?? "",
      actFormControl: inputsAPAObj.mainActivity ?? "",
      manualworkFormControl: manualwork ?? "",
      effdateFormControl: tarificateurAPAObj?.effectiveDate ?? "",
      duedateFormControl: tarificateurAPAObj?.endDate ?? "",
    });
  }

  onDeathMontChange(deathMontValue: string) {
    const deathMontValueToNumber = Number(deathMontValue);

    const medicalExpensesCaculateValue = handleMedicalExpensesCaculate(
      deathMontValueToNumber,
      MEDICAL_EXPENSE.PERCENTAGE,
    );

    this.quoteApaSteperForms?.get("contractInfoForms")?.patchValue({
      disabilityFormControl: deathMontValue,
    });

    if (deathMontValueToNumber >= MEDICAL_EXPENSE.MAX_AMOUNT) {
      this.quoteApaSteperForms?.get("contractInfoForms")?.patchValue({
        totcostFormControl: MEDICAL_EXPENSE.MAX_DEATH_VALUE,
      });
    } else {
      this.quoteApaSteperForms?.get("contractInfoForms")?.patchValue({
        totcostFormControl: medicalExpensesCaculateValue,
      });
    }
  }
}
