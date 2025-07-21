import { PaymentMethode } from "&app/@core/utils/payments/payment-methode";
import { PaymentMethodeResponse } from "&app/@shares/models/payment.module";
import { Component, EventEmitter, Input, Output } from "@angular/core";

@Component({
  selector: "app-payment-methode-view",
  templateUrl: "./payment-methode-view.component.html",
  styleUrls: ["./payment-methode-view.component.scss"],
})
export class PaymentMethodeViewComponent {
  paymentType = "";
  // isValideNumber = false;
  @Input() phoneNumber: string;
  @Input() isValideNumber: boolean;
  @Input() isRetrocommissionNumberValid: boolean;
  @Output() getpaymentmethodeData = new EventEmitter<PaymentMethodeResponse>();

  paymentMethodeSelected(value: string) {
    const paymentMethode = new PaymentMethode(this.phoneNumber, value);

    const paymentData = paymentMethode.methodeSelected();
    this.paymentmethodeData(paymentData);
  }

  paymentmethodeData(paymentData: PaymentMethodeResponse) {
    this.getpaymentmethodeData.emit(paymentData);
  }
}
