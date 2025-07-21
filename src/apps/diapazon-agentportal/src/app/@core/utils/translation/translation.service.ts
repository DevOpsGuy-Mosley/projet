import { Injectable } from "@angular/core";
import { TranslateLoader, TranslateService } from "@ngx-translate/core";
import { Observable, of } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class TranslationService {
  translateValue = "";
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

  translateYesOrNo(value: string) {
    const transformableValue = value === "Yes" ? "yes" : "no";
    let tiletTranslate = "";
    this.handleTranslateMessage(transformableValue).subscribe((message) => {
      tiletTranslate = message;
    });
    return tiletTranslate;
  }

  handleTranslateInstant(translateKey: string) {
    this.handleTranslateMessage(translateKey).subscribe((value) => {
      console.log("value", value);
      this.translateValue = value;
    });
    console.log("translateValue", this.translateValue);
    return this.translateValue;
  }
}

export const translations = { CARDS_TITLE: "This is a test" };
export class FakeLoader implements TranslateLoader {
  getTranslation(): Observable<any> {
    return of(translations);
  }
}

export class TranslateServiceStub {
  public get(key: any): Observable<any> {
    return of(key);
  }
}
