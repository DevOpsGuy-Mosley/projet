import { Component } from "@angular/core";
import { TranslationService } from "./@core/utils";

import { BundleLoadingService } from "./@core/services/bundle-loading/bundle-loading.service";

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
  constructor(
    private translationService: TranslationService,
    private bundleLoadingService: BundleLoadingService,
  ) {
    this.translationService.handleTranslation();
    this.bundleLoadingService.onBundleLoad();
  }
}
