import { Component } from "@angular/core";

@Component({
  selector: "app-product-benefits-azetudes",
  templateUrl: "./product-benefits-azetudes.component.html",
  styleUrls: ["./product-benefits-azetudes.component.scss"],
})
export class ProductBenefitsAzetudesComponent {
  productBenefitsAzEtude = [
    {
      AnnuityAmount: {
        formula1Option1: "250 000 frs CFA francs",
        formula1Option2: "250 000 frs CFA francs",
        formula2Option1: "500 000 frs CFA francs",
        formula2Option2: "500 000 frs CFA francs",
      },
      AnnualPremium: {
        formula1Option1: "13 500 frs CFA francs",
        formula1Option2: "18 500 frs CFA francs",
        formula2Option1: "27 000 frs CFA francs",
        formula2Option2: "36 500 frs CFA francs",
      },
    },
  ];
}
