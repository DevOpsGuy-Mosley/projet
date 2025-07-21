import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { Component, OnInit } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from "@angular/material/card";
import { ActivatedRoute, RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { AutoService } from "../services/auto/auto.service";
import { LocalStorageService } from "&app/@core/services/localStorageService/local-storage.service";

@Component({
  selector: "app-auto",
  standalone: true,
  providers: [TranslationService],
  imports: [MatCardModule, TranslateModule, RouterModule, MatButtonModule],
  templateUrl: "./auto.component.html",
  styleUrl: "./auto.component.scss",
})
export class AutoComponent implements OnInit {
  token = "";
  constructor(
    private translationService: TranslationService,
    private autoService: AutoService,
    private route: ActivatedRoute,
    private localStorageService: LocalStorageService,
  ) {
    this.translationService.handleTranslation();
  }

  ngOnInit() {
    this.translationService.handleTranslation();
    this.getQueryParams();
  }

  getQueryParams() {
    this.route.queryParams.subscribe((params) => {
      this.token = params["token"];
    });

    if (!this.token) {
      this.generateToken();
    } else {
      this.localStorageService.setLocalStorage(
        "partnerAccessToken",
        this.token,
      );
    }
  }

  generateToken() {
    this.autoService.sgciPartnerGenerateToken().subscribe((dataToken) => {
      this.localStorageService.setLocalStorage(
        "partnerAccessToken",
        dataToken.token,
      );
    });
  }
}
