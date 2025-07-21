import { Component, Input, OnInit } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-contract-info-forms",
  templateUrl: "./contract-info-forms.component.html",
  styleUrls: ["./contract-info-forms.component.scss"],
})
export class ContractInfoFormsComponent implements OnInit {
  @Input() managerViewMotoSteperForms: FormGroup;
  hideRequired = true;
  option = false;
  duratncontrt = true;
  guarantee = true;

  constructor() {}

  ngOnInit(): void {}

  onOptionModify(option: boolean) {
    this.option = !this.option;
    console.log("option", option);
  }
  onDurationContractModify(duratncontrt: boolean) {
    console.log("duratncontrt", duratncontrt);
  }

  onGuaranteeModify(guarantee: boolean) {
    console.log("onGuaranteeModify", guarantee);
  }
}
