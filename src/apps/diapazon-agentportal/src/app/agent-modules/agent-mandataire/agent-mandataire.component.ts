import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { Component } from "@angular/core";

@Component({
  selector: "app-agent-mandataire",
  template: `<router-outlet></router-outlet>`,
  styleUrls: ["./agent-mandataire.component.scss"],
})
export class AgentMandataireComponent {
  constructor(private translationService: TranslationService) {
    this.translationService.handleTranslation();
  }
}
