import { TranslationService } from "&app/@core/utils";
import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-error500-pages",
  templateUrl: "./error500-pages.component.html",
  styleUrls: ["./error500-pages.component.scss"],
})
export class Error500PagesComponent implements OnInit {
  constructor(private translationService: TranslationService) {}

  ngOnInit() {
    this.translationService.handleTranslation();
  }
}
