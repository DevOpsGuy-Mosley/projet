import { Component, EventEmitter, Output } from "@angular/core";
import { NgForm } from "@angular/forms";

@Component({
  selector: "app-payment-by-orange-process",
  templateUrl: "./payment-by-orange-process.component.html",
  styleUrls: ["./payment-by-orange-process.component.scss"],
})
export class PaymentByOrangeProcessComponent {
  @Output() sendStartPayment = new EventEmitter<{ otp: string }>();
  @Output() goBackEvent = new EventEmitter<boolean>();

  isAcceptOrangePayment = false;

  onAcceptOrangePayment() {
    this.isAcceptOrangePayment = true;
  }

  goBack() {
    this.goBackEvent.emit(true);
  }

  onSendOtp(form: NgForm) {
    if (form.valid) {
      this.sendStartPayment.emit(form.value);
      this.goBack();
    }
  }
}
