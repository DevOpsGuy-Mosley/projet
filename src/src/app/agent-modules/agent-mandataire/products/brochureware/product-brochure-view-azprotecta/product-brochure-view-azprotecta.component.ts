import { Component } from "@angular/core";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { Router } from "@angular/router";
import { ProductShare } from "../../../../models/commonDS";
import { ProductBrochureShareComponent } from "../../product-brochure-share/product-brochure-share.component";
import { BrochureShareServiceService } from "../../../../services/brochure-share-service.service";
import { PATH_QUOTES } from "&app/@core/utils";

@Component({
  selector: "app-product-brochure-view-azprotecta",
  templateUrl: "./product-brochure-view-azprotecta.component.html",
  styleUrls: ["./product-brochure-view-azprotecta.component.scss"],
})
export class ProductBrochureViewAzprotectaComponent {
  selected = "";
  productShare: ProductShare = {
    productName: "",
    ProductCode: "",
  };
  data = [{}];
  constructor(
    private router: Router,
    private brochureShareServiceService: BrochureShareServiceService,
    private dialog: MatDialog,
  ) {
    this.data = [{}];
  }

  onGetQuote() {
    this.router.navigate([PATH_QUOTES.quoteGetquoteProtecta]);
  }

  onShare(name: string, code: string) {
    this.productShare.productName = name;
    this.productShare.ProductCode = code;
    this.brochureShareServiceService.setShareProduct(this.productShare);
    this.dialog.open(ProductBrochureShareComponent);
  }
}
