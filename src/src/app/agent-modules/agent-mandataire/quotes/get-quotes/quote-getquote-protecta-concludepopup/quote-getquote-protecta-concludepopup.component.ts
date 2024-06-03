import { PATH_QUOTES } from "&app/@core/utils";
import { Component } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";
import { Router } from "@angular/router";

@Component({
  selector: "app-quote-getquote-protecta-concludepopup",
  templateUrl: "./quote-getquote-protecta-concludepopup.component.html",
  styleUrls: ["./quote-getquote-protecta-concludepopup.component.scss"],
})
export class QuoteGetquoteProtectaConcludepopupComponent {
  constructor(
    public dialogRef: MatDialogRef<unknown>,
    private router: Router,
  ) {}

  onDone() {
    this.dialogRef.close(QuoteGetquoteProtectaConcludepopupComponent);
    this.router.navigate([PATH_QUOTES.manageQuotes]);
  }
}
