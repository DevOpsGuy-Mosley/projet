import { TranslationService } from "&app/@core/utils";
import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-punctual-payment",
  template: `<router-outlet></router-outlet>`,
  styleUrls: ["./punctual-payment.component.scss"],
})
export class PunctualPaymentComponent implements OnInit {
  constructor(private translationService: TranslationService) {}

  ngOnInit(): void {
    this.translationService.handleTranslation();
  }
}
