import { PATH_QUOTES } from "&app/@core/utils";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { Component, OnInit } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";
import { Router } from "@angular/router";

@Component({
  selector: "app-quote-mngquote-lifeconcludepopup",
  templateUrl: "./quote-mngquote-lifeconcludepopup.component.html",
  styleUrls: ["./quote-mngquote-lifeconcludepopup.component.scss"],
})
export class QuoteMngquoteLifeconcludepopupComponent implements OnInit {
  cancerdisease: string;
  heartdisease: string;
  constructor(
    public dialogRef: MatDialogRef<unknown>,
    private router: Router,
    private quotebuyservice: QuoteBuyServiceService,
  ) {}

  ngOnInit() {
    this.cancerdisease = this.quotebuyservice.getCancerData();
    this.heartdisease = this.quotebuyservice.getHeartDiseaseData();
  }

  onDone() {
    this.dialogRef.close(QuoteMngquoteLifeconcludepopupComponent);
    this.router.navigate([PATH_QUOTES.manageQuotes]);
  }
}
