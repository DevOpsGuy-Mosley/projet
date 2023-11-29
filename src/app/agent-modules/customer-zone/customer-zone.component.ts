import { TranslationService } from "&app/@core/utils";
import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-customer-zone",
  template: `<router-outlet></router-outlet>`,
  styleUrls: ["./customer-zone.component.scss"],
})
export class CustomerZoneComponent implements OnInit {
  constructor(private translationService: TranslationService) {}

  ngOnInit(): void {
    this.translationService.handleTranslation();
  }
}
