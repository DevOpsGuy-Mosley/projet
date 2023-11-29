import { CustomerInfos } from "&app/@shares";

import { Component, Input, OnChanges, OnInit } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-quote-customer-stepper",
  templateUrl: "./quote-customer-stepper.component.html",
  styleUrls: ["./quote-customer-stepper.component.scss"],
})
export class QuoteCustomerStepperComponent implements OnInit, OnChanges {
  @Input() quoteEtudeForm: FormGroup;

  @Input() customer: CustomerInfos;

  ngOnInit() {
    this.initializeForm();
  }

  ngOnChanges(): void {
    this.initializeForm();
  }

  initializeForm() {
    this.quoteEtudeForm.get("customerEtudesForms")?.setValue({
      firstName: this.customer?.firstName ?? "",
      lastName: this.customer?.lastName ?? "",
      emailID: this.customer?.emailID ?? "",
      phoneNumber: this.customer?.phoneNumber ?? "",
    });
  }

  customerFormSubmitted() {
    this.quoteEtudeForm
      .get("customerEtudesForms")
      ?.get("firstName")
      ?.markAsTouched();
    this.quoteEtudeForm
      .get("customerEtudesForms")
      ?.get("firstName")
      ?.updateValueAndValidity();

    this.quoteEtudeForm
      .get("customerEtudesForms")
      ?.get("lastName")
      ?.markAsTouched();
    this.quoteEtudeForm
      .get("customerEtudesForms")
      ?.get("lastName")
      ?.updateValueAndValidity();

    this.quoteEtudeForm
      .get("customerEtudesForms")
      ?.get("emailID")
      ?.markAsTouched();
    this.quoteEtudeForm
      .get("customerEtudesForms")
      ?.get("emailID")
      ?.updateValueAndValidity();

    this.quoteEtudeForm
      .get("customerEtudesForms")
      ?.get("phoneNumber")
      ?.markAsTouched();
    this.quoteEtudeForm
      .get("customerEtudesForms")
      ?.get("phoneNumber")
      ?.updateValueAndValidity();
  }
}
