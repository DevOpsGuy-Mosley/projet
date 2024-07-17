import { TranslationService } from "&app/@core/utils";
import {
  CARDS_DATA,
  CLICKABLE_FIELDS,
  COLUNMS,
  FILTER_FIELDS,
  SORT_FIELD,
} from "&app/@shares/constants/policies";
import { PoliciesService } from "&app/agent-modules/services/chap-chap/policies/policies.service";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { Table } from "primeng/table";

@Component({
  selector: "app-chap-chap-contracts",
  templateUrl: "./chap-chap-contracts.component.html",
  styleUrls: ["./chap-chap-contracts.component.scss"],
})
export class ChapChapContractsComponent implements OnInit {
  searchContractForms: FormGroup = this.formBuilder.group({
    searchFormControl: [""],
  });

  isChecked = false;
  policyDetailsNewList: any = [];
  activecount = 0;
  renewalcount = 0;
  maturecount = 0;
  searchinput = "";

  cardsData = CARDS_DATA;
  colunms = COLUNMS;
  filterFields = FILTER_FIELDS;
  clickableFields = CLICKABLE_FIELDS;
  sortField = SORT_FIELD;

  policies: any[];

  constructor(
    private formBuilder: FormBuilder,
    private translationService: TranslationService,
    private policiesService: PoliciesService,
  ) {
    this.translationService.handleTranslation();
  }

  ngOnInit() {
    this.getChapChapPolicy();
  }

  getChapChapPolicy() {
    this.policiesService.getChapChapPolicy().subscribe((data) => {
      console.log("data", data.data);
      this.policies = data.data;
    });
  }

  ondisplaySpecificAcount(policyStatus: { acoutSelected: string }) {
    console.log("policyStatus", policyStatus);
  }

  onClickInputSerach() {
    this.isChecked = true;
  }

  fnCheckShowall(isChecked: boolean, table: Table) {
    this.isChecked = isChecked;
    console.log("table", table);
    console.log("is isChecked", this.isChecked);
    this.getChapChapPolicy();
  }

  fnInputSerach(event: Event) {
    console.log("fnInputSerach event", event);
    this.getChapChapPolicy();
  }

  onFieldClick(event: any): void {
    console.log("Field clicked:", event);
    // Add your custom logic here
  }
}
