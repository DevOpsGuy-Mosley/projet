import { Component, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Router } from "@angular/router";
import { ProductShare } from "../../../models/commonDS";
import { ProductBrochureShareComponent } from "../../product-brochure-share/product-brochure-share.component";
import { BrochureShareServiceService } from "../../../services/brochure-share-service.service";

@Component({
  selector: "app-product-brochure-view-azetudes",
  templateUrl: "./product-brochure-view-azetudes.component.html",
  styleUrls: ["./product-brochure-view-azetudes.component.scss"]
})
export class ProductBrochureViewAzetudesComponent implements OnInit {
  selected = "";
  productShare: ProductShare = {
    productName: "",
    ProductCode: ""
  };

  constructor(
    private router: Router,
    private brochureShareServiceService: BrochureShareServiceService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {}

  onGetQuote() {
    this.router.navigate(["Quotes/GetQuote/quote-getquote-etudes"]);
  }

  onShare(name: string, code: string) {
    this.productShare.productName = name;
    this.productShare.ProductCode = code;
    this.brochureShareServiceService.setShareProduct(this.productShare);
    let dialogRef = this.dialog.open(ProductBrochureShareComponent);
  }
}
