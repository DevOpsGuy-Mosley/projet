import { TranslationService } from "&app/@core/utils";
import { Component, OnInit } from "@angular/core";
import { Location } from "@angular/common";
@Component({
  selector: "app-error400-pages",
  templateUrl: "./error400-pages.component.html",
  styleUrls: ["./error400-pages.component.scss"],
})
export class Error400PagesComponent implements OnInit {
  constructor(
    private translationService: TranslationService,
    private location: Location,
  ) {}

  ngOnInit() {
    this.translationService.handleTranslation();
  }

  goBack(): void {
    this.location.back();
  }
}
