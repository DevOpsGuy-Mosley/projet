import { Component, Input, OnInit } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-contract-infos",
  templateUrl: "./contract-infos.component.html",
  styleUrls: ["./contract-infos.component.scss"],
})
export class ContractInfosComponent implements OnInit {
  @Input() subscriptionSteperForms: FormGroup;

  constructor() {}

  ngOnInit(): void {}
}
