import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { Component } from "@angular/core";

@Component({
  selector: "app-save-quote-views",
  standalone: true,
  imports: [],
  templateUrl: "./save-quote-views.component.html",
  styleUrl: "./save-quote-views.component.scss",
})
export class SaveQuoteViewsComponent {
  constructor(private translationService: TranslationService) {
    this.translationService.handleTranslation();
  }
}
