import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { Component, OnInit } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from "@angular/material/card";
import { RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-auto",
  standalone: true,
  providers: [TranslationService],
  imports: [MatCardModule, TranslateModule, RouterModule, MatButtonModule],
  templateUrl: "./auto.component.html",
  styleUrl: "./auto.component.scss",
})
export class AutoComponent implements OnInit {
  constructor(private translationService: TranslationService) {
    this.translationService.handleTranslation();
  }

  ngOnInit() {
    this.translationService.handleTranslation();
  }
}
