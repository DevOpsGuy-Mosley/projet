import { TranslationService } from "&app/@core/utils";
import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-manage-quotes",
  template: `<router-outlet></router-outlet>`,
  styleUrls: ["./manage-quotes.component.scss"],
})
export class ManageQuotesComponent implements OnInit {
  constructor(private translationService: TranslationService) {}

  ngOnInit(): void {
    this.translationService.handleTranslation();
  }
}
