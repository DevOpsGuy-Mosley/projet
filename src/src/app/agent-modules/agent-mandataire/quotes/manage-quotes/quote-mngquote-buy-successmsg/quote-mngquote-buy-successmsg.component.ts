import { PATH_QUOTES } from "&app/@core/utils";
import { Component, OnInit } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";
import { Router } from "@angular/router";

@Component({
  selector: "app-quote-mngquote-buy-successmsg",
  templateUrl: "./quote-mngquote-buy-successmsg.component.html",
  styleUrls: ["./quote-mngquote-buy-successmsg.component.scss"],
})
export class QuoteMngquoteBuySuccessmsgComponent implements OnInit {
  policyNum = "";
  pdtname = "";

  constructor(
    public dialogRef: MatDialogRef<unknown>,
    private router: Router,
  ) {}

  ngOnInit() {
    this.policyNum = sessionStorage.getItem("policynum") || "";
    this.pdtname = sessionStorage.getItem("pdtname") || "";
  }

  onDone() {
    this.dialogRef.close(QuoteMngquoteBuySuccessmsgComponent);
    this.router.navigate([PATH_QUOTES.manageQuotes]);
  }
}
