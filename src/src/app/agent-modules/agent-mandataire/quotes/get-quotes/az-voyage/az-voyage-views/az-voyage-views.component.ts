import { CustomerInfos } from "&app/@shares";
import { Component, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-az-voyage-views",
  templateUrl: "./az-voyage-views.component.html",
  styleUrls: ["./az-voyage-views.component.scss"],
})
export class AzVoyageViewsComponent {
  @Input() quoteVoyageForms: FormGroup;
  @Input() customer: CustomerInfos;
  // constructor() {}

  // ngOnInit(): void {}

  // saveQuote() {}
}
