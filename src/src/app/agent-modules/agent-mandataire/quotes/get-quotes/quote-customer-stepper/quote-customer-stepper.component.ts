import { CustomerInfos } from "&app/@shares";

import { AfterViewInit, Component, Input, OnChanges } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-quote-customer-stepper",
  templateUrl: "./quote-customer-stepper.component.html",
  styleUrls: ["./quote-customer-stepper.component.scss"],
})
export class QuoteCustomerStepperComponent implements AfterViewInit, OnChanges {
  @Input() quoteEtudeForm: FormGroup;

  @Input() customer: CustomerInfos;

  ngAfterViewInit() {
    this.initializeForm();
  }

  ngOnChanges(): void {
    this.initializeForm();
  }

  initializeForm() {
    this.quoteEtudeForm?.get("customerEtudesForms")?.setValue({
      firstName: this.customer?.firstName ?? "",
      lastName: this.customer?.lastName ?? "",
      emailID: this.customer?.emailID ?? "",
      phoneNumber: this.customer?.phoneNumber ?? "",
    });
  }
}
