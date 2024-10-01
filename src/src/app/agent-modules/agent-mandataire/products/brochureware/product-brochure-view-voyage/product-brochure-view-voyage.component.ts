import { ProductShare } from "&app/agent-modules/models/commonDS";
import { BrochureShareServiceService } from "&app/agent-modules/services/brochure-share-service.service";
import { Component } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { ProductBrochureShareComponent } from "../../product-brochure-share/product-brochure-share.component";
import { PATH_QUOTES } from "&app/@core/utils";

@Component({
  selector: "app-product-brochure-view-voyage",
  templateUrl: "./product-brochure-view-voyage.component.html",
  styleUrls: ["./product-brochure-view-voyage.component.scss"],
})
export class ProductBrochureViewVoyageComponent {
  productShare: ProductShare = {
    productName: "",
    ProductCode: "",
  };

  pathQuotes = PATH_QUOTES;

  constructor(
    private brochureShareServiceService: BrochureShareServiceService,
    private dialog: MatDialog,
  ) {}

  onShare(name: string, code: string) {
    this.productShare.productName = name;
    this.productShare.ProductCode = code;
    this.brochureShareServiceService.setShareProduct(this.productShare);
    this.dialog.open(ProductBrochureShareComponent);
  }
}
