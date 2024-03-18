import { Component } from "@angular/core";
import { TranslationService } from "./@core/utils";

@Component({
  selector: "app-root",
  template: `
    <div class="app-body">
      <app-loaders></app-loaders>
      <router-outlet></router-outlet>
    </div>
  `,
  styleUrls: ["./app.component.scss"],
})
export class AppComponent {
  title = "diapazon-agentportal";
  constructor(private translationService: TranslationService) {
    this.translationService.handleTranslation();
  }
}
