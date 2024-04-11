import { DatePipe } from "@angular/common";
import { Component, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-quote-mngquote-buy-protecta-continfo",
  templateUrl: "./quote-mngquote-buy-protecta-continfo.component.html",
  styleUrls: ["./quote-mngquote-buy-protecta-continfo.component.scss"],
})
export class QuoteMngquoteBuyProtectaContinfoComponent {
  effectiveDate: string;
  dueDate: string;

  @Input() quoteManagerSteperForms: FormGroup;

  constructor(private datepipe: DatePipe) {}

  dueDateSelection(effectiveDate: string) {
    this.effectiveDate = effectiveDate;
    const [day, month, year] = this.effectiveDate.split("/");
    const date = new Date(+year + 1, +month - 1, +day);
    this.dueDate = this.datepipe.transform(date, "yyyy-MM-dd") || "";
    sessionStorage.setItem("effdate", this.effectiveDate);
    sessionStorage.setItem("duedate", this.dueDate);
  }

  onSubmitContratInfo() {
    this.quoteManagerSteperForms?.get("contractInfoForms")?.patchValue({
      ddnDueDate: this.dueDate,
    });
  }
}
