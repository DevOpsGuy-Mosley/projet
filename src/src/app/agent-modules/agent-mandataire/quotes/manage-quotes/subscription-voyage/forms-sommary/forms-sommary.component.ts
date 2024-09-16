import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-forms-sommary",
  templateUrl: "./forms-sommary.component.html",
  styleUrls: ["./forms-sommary.component.scss"],
})
export class FormsSommaryComponent implements OnInit {
  @Input() subscriptionSteperForms: FormGroup;

  @Output() EditEvent = new EventEmitter<number>();

  minDate: Date;
  maxDate: Date;

  constructor() {}

  ngOnInit() {
    this.handleDateOptimale();
  }

  handleDateOptimale() {
    this.minDate = new Date();
    this.maxDate = new Date();
    this.minDate.setDate(this.minDate.getDate() + 1);
    this.maxDate.setDate(this.minDate.getDate() + 90);
  }

  handleEdition(value: number) {
    this.EditEvent.emit(value);
  }
}
