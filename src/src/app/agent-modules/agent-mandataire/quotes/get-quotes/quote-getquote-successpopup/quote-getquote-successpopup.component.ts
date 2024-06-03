import { PATH_QUOTES } from "&app/@core/utils";
import { Component } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";
import { Router } from "@angular/router";

@Component({
  selector: "app-quote-getquote-successpopup",
  templateUrl: "./quote-getquote-successpopup.component.html",
  styleUrls: ["./quote-getquote-successpopup.component.scss"],
})
export class QuoteGetquoteSuccesspopupComponent {
  constructor(
    private router: Router,
    public dialogRef: MatDialogRef<unknown>,
  ) {}

  onDone() {
    this.router.navigate([PATH_QUOTES.manageQuotes]);
    this.dialogRef.close(QuoteGetquoteSuccesspopupComponent);
  }
}
