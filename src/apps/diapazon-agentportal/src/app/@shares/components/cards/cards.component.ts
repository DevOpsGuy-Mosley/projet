import { cardDynamicClass } from "&app/@core/utils/card-dynamic-class";
import { HeadingCardData } from "&app/@shares";
import { Component, EventEmitter, Input, Output } from "@angular/core";

@Component({
  selector: "app-cards",
  templateUrl: "./cards.component.html",
  styleUrls: ["./cards.component.scss"],
})
export class CardsComponent {
  @Input() cardsData: HeadingCardData[];
  @Output() handleCheckAcount = new EventEmitter<string>();

  ondisplaySpecificAcount(value: string) {
    this.handleCheckAcount.emit(value);
  }

  getCardDynamicClass(status: string) {
    const { statusClassValue } = cardDynamicClass(status);

    return statusClassValue;
  }
}
