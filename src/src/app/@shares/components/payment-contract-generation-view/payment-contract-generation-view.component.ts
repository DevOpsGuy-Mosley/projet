import { Component, Input } from "@angular/core";

@Component({
  selector: "app-payment-contract-generation-view",
  templateUrl: "./payment-contract-generation-view.component.html",
  styleUrls: ["./payment-contract-generation-view.component.scss"],
})
export class PaymentContractGenerationViewComponent {
  @Input() isFileGenerationFailed: boolean;
  @Input() isContractGenerated: boolean;
  @Input() contractNumber: number;
}
