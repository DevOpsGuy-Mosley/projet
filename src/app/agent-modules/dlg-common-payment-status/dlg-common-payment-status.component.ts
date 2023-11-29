import { Component, OnInit } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";
import { Router } from "@angular/router";
import { Errors } from "../models/commonDS";
import {
  GetPurchasePolicyDetailsReq,
  GetPurchasePolicyDetailsResp,
  GetSycapaycontentReq,
} from "../models/subscriptionDS";
import { QuoteBuyServiceService } from "../services/quote-buy-service.service";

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
  getSycapaycontentReq: GetSycapaycontentReq = {
    customerEmail: "",
    productCode: "",
    serializeContents: "",
    amount: 0,
    mobileNo: "",
    subscriptionProductType: 0,
    paymentMethodType: 0,
  };
  policyNum = "";
  message = "";
  constructor(
    public dialogRef: MatDialogRef<any>,
    private router: Router,
    private quoteBuyService: QuoteBuyServiceService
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
          "Merci d’avoir choisi Allianz. Vous pourrez accéder aux détails de votre Police d’Assurance dans la section « Mes Contrats ».";
      } else {
        this.message =
          "Merci d’avoir choisi Allianz. Vous serez très rapidement contacté par notre Centre de Relation Client pour la livraison de votre attestation.Vous pourrez accéder aux détails de votre Police d’Assurance dans la section « Mes Contrats ».";
      }
    }

    this.policyNum = this.PurchasePolicyDetailsResp.contractNo;
  }

  onDone() {
    this.dialogRef.close(DlgCommonPaymentStatusComponent);
    this.router.navigate(["Quotes/ManageQuotes"]);
  }
}
