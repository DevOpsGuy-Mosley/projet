import { PaymentMethode } from "&app/@core/utils/payments/payment-methode";
import { PaymentMethodeResponse } from "&app/@shares/models/payment.module";
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from "@angular/core";

@Component({
  selector: "app-payment-methode-view",
  templateUrl: "./payment-methode-view.component.html",
  styleUrls: ["./payment-methode-view.component.scss"],
})
export class PaymentMethodeViewComponent implements OnChanges {
  paymentType = "";
  // isValideNumber = false;
  @Input() phoneNumber: string;
  @Input() isValideNumber: boolean;
  @Output() getpaymentmethodeData = new EventEmitter<PaymentMethodeResponse>();

  ngOnChanges(changes: SimpleChanges): void {
    // Called whenever any input property changes

    console.log("input changes:", changes);
  }

  paymentMethodeSelected(value: string) {
    const paymentMethode = new PaymentMethode(this.phoneNumber, value);

    const paymentData = paymentMethode.methodeSelected();

    console.log("paymentData", paymentData);
    this.paymentmethodeData(paymentData);
  }

  paymentmethodeData(paymentData: PaymentMethodeResponse) {
    this.getpaymentmethodeData.emit(paymentData);
  }
}
