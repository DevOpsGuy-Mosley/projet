import { Component } from "@angular/core";
<<<<<<< HEAD:src/src/app/agent-modules/agent-mandataire/products/product-brochure/product-brochure.component.ts
=======
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
>>>>>>> a1d6890c (refactor(update-to-15): updated angular 14 to 15):src/src/app/agent-modules/products/product-brochure/product-brochure.component.ts
import { MessageService } from "primeng/api";
import { ProductShare } from "../../../models/commonDS";
import { ProductBrochureShareComponent } from "../product-brochure-share/product-brochure-share.component";
import { BrochureShareServiceService } from "../../../services/brochure-share-service.service";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";
import { PATH_PRODUCT } from "&app/@core/utils";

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

  pathProducts = PATH_PRODUCT;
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
