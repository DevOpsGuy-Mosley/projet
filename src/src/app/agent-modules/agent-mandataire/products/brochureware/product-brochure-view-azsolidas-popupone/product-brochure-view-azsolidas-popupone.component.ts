import { Component } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-product-brochure-view-azsolidas-popupone",
  templateUrl: "./product-brochure-view-azsolidas-popupone.component.html",
  styleUrls: ["./product-brochure-view-azsolidas-popupone.component.scss"],
})
export class ProductBrochureViewAzsolidasPopuponeComponent {
  constructor(private dialog: MatDialogRef<unknown>) {}

  onClose() {
    this.dialog.close(ProductBrochureViewAzsolidasPopuponeComponent);
  }
}
