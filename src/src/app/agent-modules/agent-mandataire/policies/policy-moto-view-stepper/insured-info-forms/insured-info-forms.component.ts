import { Component, Input, OnInit } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-insured-info-forms",
  templateUrl: "./insured-info-forms.component.html",
  styleUrls: ["./insured-info-forms.component.scss"],
})
export class InsuredInfoFormsComponent implements OnInit {
  @Input() managerViewMotoSteperForms: FormGroup;

  hideRequired = true;

  constructor() {}

  ngOnInit(): void {}
}
