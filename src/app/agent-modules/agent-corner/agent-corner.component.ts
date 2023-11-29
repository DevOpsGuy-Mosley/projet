import { TranslationService } from "&app/@core/utils";
import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-agent-corner",
  template: `<router-outlet></router-outlet>`,
  styleUrls: ["./agent-corner.component.scss"],
})
export class AgentCornerComponent implements OnInit {
  constructor(private translationService: TranslationService) {}

  ngOnInit(): void {
    this.translationService.handleTranslation();
  }
}
