import { TranslationService } from "&app/@core/utils";
import { Component } from "@angular/core";

@Component({
  selector: "app-agent-admin",
  template: `<router-outlet></router-outlet>`,
  styleUrls: ["./agent-admin.component.scss"],
})
export class AgentAdminComponent {
  constructor(private translationService: TranslationService) {
    this.translationService.handleTranslation();
  }
}
