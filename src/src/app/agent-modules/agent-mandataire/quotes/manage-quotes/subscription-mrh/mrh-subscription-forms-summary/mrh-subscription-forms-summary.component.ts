import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-mrh-subscription-forms-summary",
  templateUrl: "./mrh-subscription-forms-summary.component.html",
  styleUrls: ["./mrh-subscription-forms-summary.component.scss"],
})
export class MrhSubscriptionFormsSummaryComponent implements OnInit {
  @Input() subscriptionSteperForms: FormGroup;

  @Output() EditEvent = new EventEmitter<number>();

  minDate = new Date();

  constructor() {}

  ngOnInit(): void {}

  handleEdition(value: number) {
    this.EditEvent.emit(value);
  }
}
