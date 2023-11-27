import { Component, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { MessageService } from "primeng/api";
import { ProductShare } from "../../models/commonDS";
import { ProductBrochureShareComponent } from "../product-brochure-share/product-brochure-share.component";
import { BrochureShareServiceService } from "../../services/brochure-share-service.service";

@Component({
  selector: "app-product-brochure",
  templateUrl: "./product-brochure.component.html",
  styleUrls: ["./product-brochure.component.scss"],
  providers: [MessageService]
})
export class ProductBrochureComponent implements OnInit {
  selected = "";
  productShare: ProductShare = {
    productName: "",
    ProductCode: ""
  };
  constructor(
    private dialog: MatDialog,
    private brochureShareServiceService: BrochureShareServiceService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {}

  onShare(name: string, code: string) {
    this.productShare.productName = name;
    this.productShare.ProductCode = code;
    this.brochureShareServiceService.setShareProduct(this.productShare);
    let dialogRef = this.dialog.open(ProductBrochureShareComponent);
  }
}
