import { TranslationService } from "&app/@core/utils";
import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-qoutes",
  template: `<router-outlet></router-outlet>`,
  styleUrls: ["./qoutes.component.scss"],
})
export class QoutesComponent implements OnInit {
  constructor(private translationService: TranslationService) {}

  ngOnInit() {
    this.translationService.handleTranslation();
  }
}
