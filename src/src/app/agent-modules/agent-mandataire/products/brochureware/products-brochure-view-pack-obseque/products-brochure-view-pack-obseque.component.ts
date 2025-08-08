import { Component } from "@angular/core";
import { MatCardModule } from "@angular/material/card";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatTooltipModule } from "@angular/material/tooltip";
import { TranslateModule } from "@ngx-translate/core";
import { DropdownModule } from "primeng/dropdown";

@Component({
  selector: "app-products-brochure-view-pack-obseque",
  standalone: true,
  imports: [
    TranslateModule,
    DropdownModule,
    MatExpansionModule,
    MatTooltipModule,
    MatFormFieldModule,
    MatCardModule,
  ],
  templateUrl: "./products-brochure-view-pack-obseque.component.html",
  styleUrl: "./products-brochure-view-pack-obseque.component.scss",
})
export class ProductsBrochureViewPackObsequeComponent {
  onGetQuoteNow() {}
}
