import { Component } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Router } from "@angular/router";
import { ProductShare } from "../../../models/commonDS";
import { ProductBrochureShareComponent } from "../../product-brochure-share/product-brochure-share.component";
import { ProductBrochureViewAzsolidasPopuponeComponent } from "../product-brochure-view-azsolidas-popupone/product-brochure-view-azsolidas-popupone.component";
import { BrochureShareServiceService } from "../../../services/brochure-share-service.service";

@Component({
  selector: "app-product-brochure-view-azsolidas",
  templateUrl: "./product-brochure-view-azsolidas.component.html",
  styleUrls: ["./product-brochure-view-azsolidas.component.scss"],
})
export class ProductBrochureViewAzsolidasComponent {
  selected = "";
  productShare: ProductShare = {
    productName: "",
    ProductCode: "",
  };

  data = [
    {
      product: "",
      Deathbenefit: "",
      Monthlycontribution: "",
      Annualbonus: "",
    },
  ];
  constructor(
    private dialog: MatDialog,
    private router: Router,
    private brochureShareServiceService: BrochureShareServiceService
  ) {
    this.data = [
      {
        product: "",
        Deathbenefit: "",
        Monthlycontribution: "",
        Annualbonus: "",
      },
    ];
  }

  onGetQuote() {
    this.router.navigate(["Quotes/GetQuote/quote-getquote-solidas"]);
  }
  onClick() {
    this.dialog.open(ProductBrochureViewAzsolidasPopuponeComponent);
  }

  onShare(name: string, code: string) {
    this.productShare.productName = name;
    this.productShare.ProductCode = code;
    this.brochureShareServiceService.setShareProduct(this.productShare);
    this.dialog.open(ProductBrochureShareComponent);
  }
}
