import { Component } from "@angular/core";

import { MatExpansionModule } from "@angular/material/expansion";
import { MatFormFieldModule } from "@angular/material/form-field";
import { Router } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-products-brochure-view-pack-obseque",
  standalone: true,
  imports: [TranslateModule, MatExpansionModule, MatFormFieldModule],
  templateUrl: "./products-brochure-view-pack-obseque.component.html",
  styleUrl: "./products-brochure-view-pack-obseque.component.scss",
})
export class ProductsBrochureViewPackObsequeComponent {
  constructor(private router: Router) {}
  onGetQuoteNow() {
    this.router.navigate([
      "/Mandataire/Products/Brochureware/quote-getquote-pack-obseque",
    ]);
  }
}
