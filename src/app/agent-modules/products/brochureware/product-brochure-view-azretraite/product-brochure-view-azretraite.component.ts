import { Component, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Router } from "@angular/router";
import { ProductShare } from "../../../models/commonDS";
import { ProductBrochureShareComponent } from "../../product-brochure-share/product-brochure-share.component";
import { BrochureShareServiceService } from "../../../services/brochure-share-service.service";

@Component({
  selector: "app-product-brochure-view-azretraite",
  templateUrl: "./product-brochure-view-azretraite.component.html",
  styleUrls: ["./product-brochure-view-azretraite.component.scss"]
})
export class ProductBrochureViewAzretraiteComponent implements OnInit {
  selected = "";
  productShare: ProductShare = {
    productName: "",
    ProductCode: ""
  };

  constructor(
    private dialog: MatDialog,
    private router: Router,
    private brochureShareServiceService: BrochureShareServiceService
  ) {}

  ngOnInit(): void {}
  onGetQuote() {
    this.router.navigate(["Quotes/GetQuote/quote-getquote-retraite"]);
  }

  onShare(name: string, code: string) {
    this.productShare.productName = name;
    this.productShare.ProductCode = code;
    this.brochureShareServiceService.setShareProduct(this.productShare);
    let dialogRef = this.dialog.open(ProductBrochureShareComponent);
  }
}
