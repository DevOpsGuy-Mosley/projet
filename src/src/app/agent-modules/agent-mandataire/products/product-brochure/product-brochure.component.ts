import { Component } from "@angular/core";
import { MessageService } from "primeng/api";
import { ProductShare } from "../../../models/commonDS";
import { ProductBrochureShareComponent } from "../product-brochure-share/product-brochure-share.component";
import { BrochureShareServiceService } from "../../../services/brochure-share-service.service";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";

@Component({
  selector: "app-product-brochure",
  templateUrl: "./product-brochure.component.html",
  styleUrls: ["./product-brochure.component.scss"],
  providers: [MessageService],
})
export class ProductBrochureComponent {
  selected = "";
  productShare: ProductShare = {
    productName: "",
    ProductCode: "",
  };
  constructor(
    private brochureShareServiceService: BrochureShareServiceService,
    private _dialogService: DialogService,
  ) {}

  onShare(name: string, code: string) {
    this.productShare.productName = name;
    this.productShare.ProductCode = code;
    this.brochureShareServiceService.setShareProduct(this.productShare);
    this._dialogService.showDialog(ProductBrochureShareComponent);
  }
}
