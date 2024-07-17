import { cardDynamicClass } from "&app/@core/utils/card-dynamic-class";
import { Component, EventEmitter, Input, Output } from "@angular/core";

@Component({
  selector: "app-cards",
  templateUrl: "./cards.component.html",
  styleUrls: ["./cards.component.scss"],
})
export class CardsComponent {
  @Input() cardsData: { label: string; value: number; type: string }[];
  @Output() handleCheckAcount = new EventEmitter<{ acoutSelected: string }>();

  ondisplaySpecificAcount(value: string) {
    this.handleCheckAcount.emit({ acoutSelected: value });
  }

  getCardDynamicClass(status: string) {
    const { statusClassValue } = cardDynamicClass(status);

    return statusClassValue;
  }
}
