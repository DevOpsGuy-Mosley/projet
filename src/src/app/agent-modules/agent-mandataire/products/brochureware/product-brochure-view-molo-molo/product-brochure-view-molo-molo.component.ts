import { PATH_QUOTES } from "&app/@core/utils";
import { Component } from "@angular/core";
import { Router } from "@angular/router";

@Component({
  selector: "app-product-brochure-view-molo-molo",
  templateUrl: "./product-brochure-view-molo-molo.component.html",
  styleUrl: "./product-brochure-view-molo-molo.component.scss",
})
export class ProductBrochureViewMoloMoloComponent {
  constructor(private router: Router) {}

  onGetQuoteNow() {
    this.router.navigate([PATH_QUOTES.quoteGetQuoteMoloMolo]);
  }
}
