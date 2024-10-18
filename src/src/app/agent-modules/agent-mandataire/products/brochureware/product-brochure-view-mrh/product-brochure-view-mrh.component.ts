import { BrochureShareServiceService } from "&app/agent-modules/services/brochure-share-service.service";
import { Component, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { ProductBrochureShareComponent } from "../../product-brochure-share/product-brochure-share.component";
import { ProductShare } from "&app/agent-modules/models/commonDS";

@Component({
  selector: "app-product-brochure-view-mrh",
  templateUrl: "./product-brochure-view-mrh.component.html",
  styleUrls: ["./product-brochure-view-mrh.component.scss"],
})
export class ProductBrochureViewMrhComponent implements OnInit {
  productShare: ProductShare = {
    productName: "",
    ProductCode: "",
  };

  constructor(
    private brochureShareServiceService: BrochureShareServiceService,
    private dialog: MatDialog,
  ) {}

  ngOnInit(): void {}

  onShare(name: string, code: string) {
    this.productShare.productName = name;
    this.productShare.ProductCode = code;
    this.brochureShareServiceService.setShareProduct(this.productShare);
    this.dialog.open(ProductBrochureShareComponent);
  }
}
