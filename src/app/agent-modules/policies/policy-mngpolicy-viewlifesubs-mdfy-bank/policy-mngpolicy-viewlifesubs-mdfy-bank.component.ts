import {
  BancaProductDtls,
  DMWAllProductsDetails,
} from "&app/agent-modules/models/InfoServiceDS";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-policy-mngpolicy-viewlifesubs-mdfy-bank",
  templateUrl: "./policy-mngpolicy-viewlifesubs-mdfy-bank.component.html",
  styleUrls: ["./policy-mngpolicy-viewlifesubs-mdfy-bank.component.scss"],
})
export class PolicyMngpolicyViewlifesubsMdfyBankComponent implements OnInit {
  formModifyBank = this.formBuilder.group({
    ddnBank: new FormControl(""),
  });

  dMWAllProductsDetails: DMWAllProductsDetails;

  hideRequired = true;
  bancaProducts: BancaProductDtls[];

  constructor(
    private formBuilder: FormBuilder,
    private dialog: MatDialogRef<unknown>,
    private agentpoliciesservice: AgentpoliciesServiceService,
  ) {}

  ngOnInit() {
    const productsDetails = sessionStorage.getItem("bankddndtls");
    if (productsDetails !== null) {
      this.dMWAllProductsDetails = JSON.parse(productsDetails);
      this.bancaProducts = this.dMWAllProductsDetails?.bancaProducts;
    }
  }

  btnCancel() {
    this.dialog.close(PolicyMngpolicyViewlifesubsMdfyBankComponent);
  }

  btnUpdate() {
    this.agentpoliciesservice.setBank(this.formModifyBank.value.ddnBank);
    this.dialog.close(PolicyMngpolicyViewlifesubsMdfyBankComponent);
  }
}
