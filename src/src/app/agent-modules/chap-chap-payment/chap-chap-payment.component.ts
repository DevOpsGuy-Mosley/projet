import { TranslationService } from "&app/@core/utils";
import { Component } from "@angular/core";

@Component({
  selector: "app-chap-chap-payment",
  templateUrl: "./chap-chap-payment.component.html",
  styleUrls: ["./chap-chap-payment.component.scss"],
})
export class ChapChapPaymentComponent {
  constructor(private translationService: TranslationService) {
    this.translationService.handleTranslation();
  }
}
