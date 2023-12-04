import { TranslationService } from "&app/@core/utils";
import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-getquote",
  template: `<router-outlet></router-outlet>`,
  styleUrls: ["./getquote.component.scss"],
})
export class GetquoteComponent implements OnInit {
  constructor(private translationService: TranslationService) {}

  ngOnInit(): void {
    this.translationService.handleTranslation();
  }
}
