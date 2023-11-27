import { Component, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Router } from "@angular/router";
import { ProductShare } from "../../../models/commonDS";
import { ProductBrochureShareComponent } from "../../product-brochure-share/product-brochure-share.component";
import { BrochureShareServiceService } from "../../../services/brochure-share-service.service";

@Component({
  selector: "app-product-brochure-view-azprotecta",
  templateUrl: "./product-brochure-view-azprotecta.component.html",
  styleUrls: ["./product-brochure-view-azprotecta.component.scss"]
})
export class ProductBrochureViewAzprotectaComponent implements OnInit {
  selected = "";
  productShare: ProductShare = {
    productName: "",
    ProductCode: ""
  };
  data: any;
  constructor(
    private router: Router,
    private brochureShareServiceService: BrochureShareServiceService,
    private dialog: MatDialog
  ) {
    this.data = [{}];
  }

  ngOnInit(): void {}
  onGetQuote() {
    this.router.navigate(["Quotes/GetQuote/quote-getquote-protecta"]);
  }

  onShare(name: string, code: string) {
    this.productShare.productName = name;
    this.productShare.ProductCode = code;
    this.brochureShareServiceService.setShareProduct(this.productShare);
    let dialogRef = this.dialog.open(ProductBrochureShareComponent);
  }
}
