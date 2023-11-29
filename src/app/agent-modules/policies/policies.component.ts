import { TranslationService } from "&app/@core/utils";
import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-policies",
  template: `<router-outlet></router-outlet>`,
  styleUrls: ["./policies.component.scss"],
})
export class PoliciesComponent implements OnInit {
  constructor(private translationService: TranslationService) {}

  ngOnInit() {
    this.translationService.handleTranslation();
  }
}
