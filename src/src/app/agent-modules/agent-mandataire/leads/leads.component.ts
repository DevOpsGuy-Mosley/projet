import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-leads",
  template: `<router-outlet></router-outlet>`,
})
export class LeadsComponent implements OnInit {
  constructor(private translationService: TranslationService) {}

  ngOnInit() {
    this.translationService.handleTranslation();
  }
}
