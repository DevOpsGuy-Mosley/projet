import { TranslationService } from "&app/@core/utils";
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

  colunms = [
    { field: "contractNumber", header: "pol_no", columnFilter: true },
    { field: "firstname", header: "cust_name", columnFilter: true },
    { field: "birthdate", header: "d_o_b", columnFilter: false },
    { field: "phone", header: "ph_no", columnFilter: true },
    { field: "productModel", header: "products_list", columnFilter: false },
    { field: "dateOfEffect", header: "pol_init", columnFilter: true },
    { field: "Consult_policy", header: "view_pol", columnFilter: false },
    { field: "sharee", header: "sharee", columnFilter: false },
    { field: "status", header: "status", columnFilter: false },
  ];
  filterFields = ["firstname", "lastname", "phone", "productModel"];
  clickableFields = ["Consult_policy", "sharee", "status"];
  sortField = "id";
  policies: any[];

  constructor(
    private formBuilder: FormBuilder,
    private translationService: TranslationService,
    private policiesService: PoliciesService,
  ) {
    this.translationService.handleTranslation();
  }

  ngOnInit(): void {
    this.getChapChapPolicy();
  }

  getChapChapPolicy() {
    this.policiesService.getChapChapPolicy().subscribe((data) => {
      console.log("data", data.data);
      this.policies = data.data;
    });
  }

  ondisplaySpecificAcount(policyStatus: string) {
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
