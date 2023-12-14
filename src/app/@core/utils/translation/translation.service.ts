import { Injectable } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";

@Injectable({
  providedIn: "root",
})
export class TranslationService {
  constructor(public translationService: TranslateService) {}

  handleTranslation() {
    this.translationService.setDefaultLang("fr");
    const lang = localStorage.getItem("lang") || "fr";
    this.translationService.use(lang);
    document.documentElement.lang = lang;
  }

  getTranslateMessage(translateKey = "translateKey") {
    return this.translationService
      .get([translateKey])
      .subscribe((data) => data);
  }

  handleTranslateMessage(translateKey: string) {
    return this.translationService.get(translateKey);
  }
}
