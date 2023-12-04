import { Component } from "@angular/core";

@Component({
  selector: "app-product-benefits-azetudes",
  templateUrl: "./product-benefits-azetudes.component.html",
  styleUrls: ["./product-benefits-azetudes.component.scss"],
})
export class ProductBenefitsAzetudesComponent {
  data: any;
  constructor() {
    this.data = [{}];
  }
}
