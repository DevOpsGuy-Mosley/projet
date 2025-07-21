import { TranslateService } from "@ngx-translate/core";
import { of } from "rxjs";

export class MockTranslateService {
  // Mock get() method to return an observable with the translation string

  translateValue = "";
  constructor(public translationService: TranslateService) {}

  handleTranslation() {
    this.translationService.setDefaultLang("fr");
    const lang = localStorage.getItem("lang") || "fr";
    this.translationService.use(lang);
    document.documentElement.lang = lang;
  }
  get(key: string) {
    return of(key); // Simply return the key itself for testing
  }

  // Optionally mock other methods like instant()
  instant(key: string) {
    return key; // Return the key as the "translated" value
  }
}
