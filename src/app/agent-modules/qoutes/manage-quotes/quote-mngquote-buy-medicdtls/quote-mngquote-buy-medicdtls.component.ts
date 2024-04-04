import { HealthResponse } from "&app/agent-modules/models/subscriptionDS";
import { AfterViewInit, Component, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-quote-mngquote-buy-medicdtls",
  templateUrl: "./quote-mngquote-buy-medicdtls.component.html",
  styleUrls: ["./quote-mngquote-buy-medicdtls.component.scss"],
})
export class QuoteMngquoteBuyMedicdtlsComponent implements AfterViewInit {
  arhealthresp: HealthResponse[] = [
    {
      questionCode: "",
      answer: false,
      comment: "",
    },
  ];

  @Input() quoteManagerSteperForms: FormGroup;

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
