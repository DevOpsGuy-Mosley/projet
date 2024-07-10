import { CheckChapChapPaymentResp } from "&app/@shares/models/sycapay";
import { Component, Input } from "@angular/core";

@Component({
  selector: "app-payment-retrocommission-view",
  templateUrl: "./payment-retrocommission-view.component.html",
  styleUrls: ["./payment-retrocommission-view.component.scss"],
})
export class PaymentRetrocommissionViewComponent {
  @Input() startCommitionMobilePaymentResp: CheckChapChapPaymentResp;
  @Input() isRetrocommussionFailed: boolean;
  @Input() isCheckChapChapPaymentStatusFailed: boolean;
  @Input() isCheckChapChapPaymentStatusTimeout: boolean;
  @Input() isCheckChapChapPaymentStatusSucces: boolean;
}
