import { HealthResponse } from "&app/agent-modules/models/subscriptionDS";
import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-quote-mngquote-buy-protecta-medicdtls",
  templateUrl: "./quote-mngquote-buy-protecta-medicdtls.component.html",
  styleUrls: ["./quote-mngquote-buy-protecta-medicdtls.component.scss"],
})
export class QuoteMngquoteBuyProtectaMedicdtlsComponent {
  @Output() CancerHeartValueEvent = new EventEmitter<boolean>();

  healthresp: HealthResponse = {
    questionCode: "",
    answer: false,
    comment: "",
  };
  arhealthresp: HealthResponse[] = [];

  @Input() quoteManagerSteperForms: FormGroup;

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
    this.quoteManagerSteperForms.get("contractInfoForms")?.patchValue({
      healthResponses: this.arhealthresp,
    });
  }
}
