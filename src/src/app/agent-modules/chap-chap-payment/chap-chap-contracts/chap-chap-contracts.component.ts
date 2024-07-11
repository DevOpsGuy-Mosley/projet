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

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {}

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
  }

  fnInputSerach(event: Event) {
    const value = (event.target as HTMLTextAreaElement).value;
    console.log("values", value);
  }
}
