import { Component } from "@angular/core";

@Component({
  selector: "app-product-benefits-azsolidas",
  templateUrl: "./product-benefits-azsolidas.component.html",
  styleUrls: ["./product-benefits-azsolidas.component.scss"],
})
export class ProductBenefitsAzsolidasComponent {
  data = [
    {
      vip: {
        deathBenefit: "3 00 000 frs F CFA",
        monthlyFee: "50 000 frs F CFA",
        annualBonus: "30 000 frs F CFA",
      },
      medium: {
        deathBenefit: "2 000 000 frs F CFA",
        monthlyFee: "35 000 frs F CFA",
        annualBonus: "35 000 frs F CFA",
      },
      ecoPlus: {
        deathBenefit: "1 500 000 frs F CFA",
        monthlyFee: "25 000 frs F CFA",
        annualBonus: "15 000 frs F CFA",
      },
      eco: {
        deathBenefit: "1 000 000 frs F CFA",
        monthlyFee: "15 000 frs F CFA",
        annualBonus: "10 000 frs F CFA",
      },
      social: {
        deathBenefit: "500 000 frs F CFA",
        monthlyFee: "10 000 frs F CFA",
        annualBonus: "5 000 frs F CFA",
      },
    },
  ];
}
