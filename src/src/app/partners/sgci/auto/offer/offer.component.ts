import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { Component } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from "@angular/material/card";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatTooltipModule } from "@angular/material/tooltip";
import { Router, RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { DropdownModule } from "primeng/dropdown";

@Component({
  selector: "app-offer",
  standalone: true,
  providers: [TranslationService],
  imports: [
    MatCardModule,
    RouterModule,
    DropdownModule,
    MatExpansionModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatTooltipModule,
    TranslateModule,
  ],

  templateUrl: "./offer.component.html",
  styleUrl: "./offer.component.scss",
})
export class OfferComponent {
  constructor(
    private translationService: TranslationService,
    private router: Router,
  ) {
    this.translationService.handleTranslation();
  }

  onGetQuoteNow() {
    // Handle the logic for getting a quote
    console.log("Get Quote Now button clicked");
  }

  onBackToLandingPage() {
    this.router.navigate(["/Partners/SGCI/Auto"]);
  }
}
