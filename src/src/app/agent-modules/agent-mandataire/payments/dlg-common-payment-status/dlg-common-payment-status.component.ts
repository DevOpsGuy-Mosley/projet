import { Component, OnInit } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";
import { Router } from "@angular/router";
import { Errors } from "../../../models/commonDS";
import {
  GetPurchasePolicyDetailsReq,
  GetPurchasePolicyDetailsResp,
  SycapaycontentDTO,
} from "../../../models/subscriptionDS";
import { QuoteBuyServiceService } from "../../../services/quote-buy-service.service";
import { PATH_QUOTES } from "&app/@core/utils";

@Component({
  selector: "app-dlg-common-payment-status",
  templateUrl: "./dlg-common-payment-status.component.html",
  styleUrls: ["./dlg-common-payment-status.component.scss"],
})
export class DlgCommonPaymentStatusComponent implements OnInit {
  errors: Errors = {
    errorrCode: "",
    actualError: "",
    errorrTitle: "",
    errorrMessage: "",
  };
  PurchasePolicyDetailsReq: GetPurchasePolicyDetailsReq = {
    orderid: "",
  };
  PurchasePolicyDetailsResp: GetPurchasePolicyDetailsResp = {
    paymentStatus: false,
    contractNo: "",
    apiStatus: false,
    apiErrorDtls: this.errors,
  };
  getSycapaycontentReq: SycapaycontentDTO;
  policyNum = "";
  message = "";
  constructor(
    public dialogRef: MatDialogRef<unknown>,
    private router: Router,
    private quoteBuyService: QuoteBuyServiceService,
  ) {}

  ngOnInit(): void {
    this.PurchasePolicyDetailsResp =
      this.quoteBuyService.getPurchasePolicyDetailsResp();
    this.getSycapaycontentReq =
      this.quoteBuyService.getSycapaycontentReqValue();
    if (
      this.PurchasePolicyDetailsResp.paymentStatus === true &&
      this.PurchasePolicyDetailsResp.contractNo === ""
    ) {
      this.message =
        "Nous avons reçu votre paiement. Nous vous fournirons bientôt les détails du contrat.";
    } else if (
      this.PurchasePolicyDetailsResp.paymentStatus === true &&
      this.PurchasePolicyDetailsResp.contractNo != ""
    ) {
      if (this.getSycapaycontentReq.subscriptionProductType === 0) {
        this.message =
          "Merci d’avoir choisi SanlamAllianz. Vous pourrez accéder aux détails de votre Police d’Assurance dans la section « Mes Contrats ».";
      } else {
        this.message =
          "Merci d’avoir choisi SanlamAllianz. Vous serez très rapidement contacté par notre Centre de Relation Client pour la livraison de votre attestation.Vous pourrez accéder aux détails de votre Police d’Assurance dans la section « Mes Contrats ».";
      }
    }

    this.policyNum = this.PurchasePolicyDetailsResp.contractNo;
  }

  onDone() {
    this.dialogRef.close(DlgCommonPaymentStatusComponent);
    this.router.navigate([PATH_QUOTES.manageQuotes]);
  }
}
