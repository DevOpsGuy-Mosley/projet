import { Component, OnInit } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-cstmzone-cstmpayatagent-successmsg",
  templateUrl: "./cstmzone-cstmpayatagent-successmsg.component.html",
  styleUrls: ["./cstmzone-cstmpayatagent-successmsg.component.scss"],
})
export class CstmzoneCstmpayatagentSuccessmsgComponent implements OnInit {
  policyNumber = "";
  productName = "";
  constructor(public dialogRef: MatDialogRef<unknown>) {}

  ngOnInit() {
    this.policyNumber = sessionStorage.getItem("PaidPolicyNumber") || "";
    this.productName = sessionStorage.getItem("ProductName") || "";
  }

  onDone() {
    this.dialogRef.close(CstmzoneCstmpayatagentSuccessmsgComponent);
  }
}
