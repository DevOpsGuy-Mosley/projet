import { Component } from "@angular/core";

@Component({
  selector: "app-product-benefits-voyage",
  templateUrl: "./product-benefits-voyage.component.html",
  styleUrls: ["./product-benefits-voyage.component.scss"],
})
export class ProductBenefitsVoyageComponent {
  data = [
    {
      OneTofiveteenDays: {
        espaceShengen1: "18 000 frs F CFA",
        mondeEntier1: "22 000 frs F CFA",
        espaceShengen2: "28 000 frs F CFA",
        mondeEntier2: "35 000 frs F CFA",
      },
      sixteenToThirtyOne: {
        espaceShengen1: "28 000 frs F CFA",
        mondeEntier1: "32 000 frs F CFA",
        espaceShengen2: "38 000 frs F CFA",
        mondeEntier2: "50 000 frs F CFA",
      },
      thirtyTowToSixTyOne: {
        espaceShengen1: "40 000 frs F CFA",
        mondeEntier1: "45 000 frs F CFA",
        espaceShengen2: "55 000 frs F CFA",
        mondeEntier2: "65 000 frs F CFA",
      },
      sixtyTowToNinetyTow: {
        espaceShengen1: "52 000 frs F CFA",
        mondeEntier1: "60 000 frs F CFA",
        espaceShengen2: "70 000 frs F CFA",
        mondeEntier2: "75 000 frs F CFA",
      },
      ninetyThreeToOneHundredAndTwentyThree: {
        espaceShengen1: "60 000 frs F CFA",
        mondeEntier1: "Non commercialisé",
        espaceShengen2: "90 000 frs F CFA",
        mondeEntier2: "Non commercialisé",
      },
      sixMonthsMultiEntry: {
        espaceShengen1: "80 000 frs F CFA",
        mondeEntier1: "85 000 frs F CFA",
        espaceShengen2: "130 000 frs F CFA",
        mondeEntier2: "110 000 frs F CFA",
      },
      oneYearMonthMultiEntry: {
        espaceShengen1: "90 000 frs F CFA",
        mondeEntier1: "85 000 frs F CFA",
        espaceShengen2: "100 000 frs F CFA",
        mondeEntier2: "155 000 frs F CFA",
      },
    },
  ];
}
