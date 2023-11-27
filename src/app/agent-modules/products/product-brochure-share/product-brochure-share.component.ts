import { Component, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators
} from "@angular/forms";
import { MatDialogRef } from "@angular/material/dialog";
import { Router } from "@angular/router";
import { MessageService } from "primeng/api";
import {
  SharebrochureParam,
  SharebrochureResp
} from "../../models/AgentPoliciesDS";
import { ProductShare } from "../../models/commonDS";
import { BrochureShareServiceService } from "../../services/brochure-share-service.service";
@Component({
  selector: "app-product-brochure-share",
  templateUrl: "./product-brochure-share.component.html",
  styleUrls: ["./product-brochure-share.component.scss"],
  providers: [MessageService]
})
export class ProductBrochureShareComponent implements OnInit {
  hide: "";
  product: string;
  shareitem: string;
  hideRequired: boolean = true;
  sharebrochureParam: SharebrochureParam = {
    productcode: "",
    emails: "",
    emailSubject: "",
    emailMessage: ""
  };
  sharebrochureResp: SharebrochureResp;

  myFormProduct = this.formBuilder.group({
    txtEmail: new FormControl("", [Validators.required]),
    txtemailSubject: new FormControl("", [Validators.required]),
    txtEmailMessage: new FormControl("", [Validators.required])
  });
  productShare: ProductShare;

  constructor(
    private formBuilder: FormBuilder,
    private brochureShareServiceService: BrochureShareServiceService,
    public dialogRef: MatDialogRef<any>,
    private messageService: MessageService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.productShare = this.brochureShareServiceService.getShareProduct();
    this.shareitem = this.productShare.productName;
    // if(sharepopup=="AZ Assur Etudes"){
    // this.shareitem = "AZ Assur Etudes";
    // }
    // if(sharepopup=="AZ Assur Solidas"){
    // this.shareitem="AZ Assur Solidas";
    // }
    // if(sharepopup=="AZ Assur Retraite"){
    //   this.shareitem="AZ Assur Retraite";
    // }
    // if(sharepopup=="AZ APA"){
    //   this.shareitem="AZ APA";
    // }
    // if(sharepopup=="AZ Assur Protecta"){
    //   this.shareitem="AZ Assur Protecta";
    // }
    // if(sharepopup=="AZ Assurance Auto"){
    //   this.shareitem="AZ Assurance Auto";
    // }
  }

  ngOnDestroy() {
    this.productShare = {} as ProductShare;
    this.sharebrochureParam = {} as SharebrochureParam;
  }
  showTopCenter(severity: string = "info", summary: string, detail: string) {
    this.messageService.add({
      key: "tc",
      severity: "success",
      summary: summary,
      detail: detail,
      life: 3000
    });
    this.dialogRef.close(ProductBrochureShareComponent);
  }
  clear() {
    this.messageService.clear();
  }

  OnCancel() {
    this.dialogRef.close(ProductBrochureShareComponent);
  }

  async btnSendsubmitForm() {
    this.sharebrochureParam.productcode = this.productShare.ProductCode;
    this.sharebrochureParam.emails = this.myFormProduct.value.txtEmail;
    this.sharebrochureParam.emailSubject = this.myFormProduct.value.txtemailSubject;
    this.sharebrochureParam.emailMessage = this.myFormProduct.value.txtEmailMessage;

    (await this.brochureShareServiceService.ShareBrochure(
      this.sharebrochureParam
    )).subscribe(async data => {
      this.sharebrochureResp = data;
      if (this.sharebrochureResp.apistatus) {
        this.showTopCenter("success", "Success", "Quote Saved Successfully");
      } else {
        this.dialogRef.close(ProductBrochureShareComponent);
      }
    });
  }
}
