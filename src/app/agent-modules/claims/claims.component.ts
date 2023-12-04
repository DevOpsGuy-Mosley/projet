import { TranslationService } from "&app/@core/utils";
import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-claims",
  template: `<router-outlet></router-outlet>`,
  styleUrls: ["./claims.component.scss"],
})
export class ClaimsComponent implements OnInit {
  constructor(private translationService: TranslationService) {}

  ngOnInit(): void {
    this.translationService.handleTranslation();
  }
}
