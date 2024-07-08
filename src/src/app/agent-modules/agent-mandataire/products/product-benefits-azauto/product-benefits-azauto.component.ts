import { TranslationService } from "&app/@core/utils";
import { Component } from "@angular/core";

@Component({
  selector: "app-product-benefits-azauto",
  templateUrl: "./product-benefits-azauto.component.html",
  styleUrls: ["./product-benefits-azauto.component.scss"],
})
export class ProductBenefitsAzautoComponent {
  constructor(private translationService: TranslationService) {
    this.translationService.handleTranslation();
  }
}
