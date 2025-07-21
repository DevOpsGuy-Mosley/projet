import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { HealthResponse } from "&app/agent-modules/models/subscriptionDS";
import { AfterViewInit, Component, Inject, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";

@Component({
  selector: "app-quote-mngquote-buy-medicdtls",
  templateUrl: "./quote-mngquote-buy-medicdtls.component.html",
  styleUrls: ["./quote-mngquote-buy-medicdtls.component.scss"],
})
export class QuoteMngquoteBuyMedicdtlsComponent implements AfterViewInit {
  @Input() quoteManagerSteperForms: FormGroup;
  arhealthresp: HealthResponse[] = [
    {
      questionCode: "",
      answer: false,
      comment: "",
    },
  ];

  constructor(
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    translateCalendar(this._locale, this._adapter);
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.initializeForm();
    });
  }

  initializeForm() {
    this.quoteManagerSteperForms?.get("healthDetailsForms")?.patchValue({
      numHeight: "",
      numWeight: "",
      numBP: "",
      ddnCancer: "No",
      ddnHeartDisease: "No",
      ddnSelectHeartDisease: "No",
      ddnCommonDisease: "No",
      commondisease: "No",
      ddnPulmonryDisease: "No",
      pulmonarydisease: "No",
      ddnHiv: "No",
      arhealthresp: this.arhealthresp,
    });
  }

  ddnQuestionAnswer(answer: string, questioncode: string) {
    const temphealthresp: HealthResponse = {
      questionCode: "",
      answer: false,
      comment: "",
    };
    if (answer === "Yes") {
      temphealthresp.answer = true;
    } else if (answer === "No") {
      temphealthresp.answer = false;
    }
    temphealthresp.questionCode = questioncode;
    let flag = 0;
    this.arhealthresp.forEach((element) => {
      if (element.questionCode === questioncode) {
        element.answer = temphealthresp.answer;
        flag = 1;
      }
    });
    if (!flag) {
      this.arhealthresp.push(temphealthresp);
    }
  }

  onSubmitHealthDetails() {
    this.quoteManagerSteperForms?.get("healthDetailsForms")?.patchValue({
      arhealthresp: this.arhealthresp,
    });
  }
}
