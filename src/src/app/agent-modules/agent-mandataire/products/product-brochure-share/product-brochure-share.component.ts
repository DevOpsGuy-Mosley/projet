import { Component, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormControl, Validators } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";
import { MessageService } from "primeng/api";
import {
  SharebrochureParam,
  SharebrochureResp,
} from "../../../models/AgentPoliciesDS";
import { ProductShare } from "../../../models/commonDS";
import { BrochureShareServiceService } from "../../../services/brochure-share-service.service";
@Component({
  selector: "app-product-brochure-share",
  templateUrl: "./product-brochure-share.component.html",
  styleUrls: ["./product-brochure-share.component.scss"],
  providers: [MessageService],
})
export class ProductBrochureShareComponent implements OnInit, OnDestroy {
  hide: "";
  product: string;
  shareitem: string;
  hideRequired = true;
  sharebrochureParam: SharebrochureParam = {
    productcode: "",
    emails: "",
    emailSubject: "",
    emailMessage: "",
  };
  sharebrochureResp: SharebrochureResp;

  myFormProduct = this.formBuilder.group({
    txtEmail: new FormControl("", [Validators.required]),
    txtemailSubject: new FormControl("", [Validators.required]),
    txtEmailMessage: new FormControl("", [Validators.required]),
  });
  productShare: ProductShare;
  loading = false;

  constructor(
    private formBuilder: FormBuilder,
    private brochureShareServiceService: BrochureShareServiceService,
    public dialogRef: MatDialogRef<unknown>,
    private messageService: MessageService,
  ) {}

  ngOnInit() {
    this.productShare = this.brochureShareServiceService.getShareProduct();

    this.shareitem = this.productShare?.productName;
  }

  showTopCenter(severity = "info", summary: string, detail: string) {
    this.messageService.add({
      key: "tc",
      severity: severity,
      summary: summary,
      detail: detail,
      life: 3000,
    });
    this.dialogRef.close(ProductBrochureShareComponent);
  }
  clear() {
    this.messageService.clear();
  }

  OnCancel() {
    this.dialogRef.close(ProductBrochureShareComponent);
  }

  btnSendsubmitForm() {
    this.loading = true;
    this.sharebrochureParam.productcode = this.productShare.ProductCode;
    this.sharebrochureParam.emails = this.myFormProduct.value.txtEmail;
    this.sharebrochureParam.emailSubject =
      this.myFormProduct.value.txtemailSubject;
    this.sharebrochureParam.emailMessage =
      this.myFormProduct.value.txtEmailMessage;
    this.brochureShareServiceService
      .ShareBrochure(this.sharebrochureParam)
      .subscribe((data) => {
        this.sharebrochureResp = data;
        if (this.sharebrochureResp.apistatus) {
          this.showTopCenter("success", "Success", "Quote Saved Successfully");
        } else {
          this.dialogRef.close(ProductBrochureShareComponent);
        }
        this.loading = false;
      });
  }

  ngOnDestroy() {
    this.productShare = {} as ProductShare;
    this.sharebrochureParam = {} as SharebrochureParam;
  }
}
