import { translateCalendar } from "&app/@core/utils/translate-calendar";
import {
  BancaProductDtls,
  DMWAllProductsDetails,
} from "&app/agent-modules/models/InfoServiceDS";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";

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
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    translateCalendar(this._locale, this._adapter);
  }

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
