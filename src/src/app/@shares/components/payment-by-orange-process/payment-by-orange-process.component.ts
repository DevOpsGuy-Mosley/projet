import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from "@angular/core";
import { NgForm } from "@angular/forms";

@Component({
  selector: "app-payment-by-orange-process",
  templateUrl: "./payment-by-orange-process.component.html",
  styleUrls: ["./payment-by-orange-process.component.scss"],
})
export class PaymentByOrangeProcessComponent implements OnChanges {
  @Output() sendStartPayment = new EventEmitter<{ otp: string }>();
  @Output() goBackEvent = new EventEmitter<boolean>();
  @Input() isSubmited: boolean;
  @Input() invalidOTP: boolean;
  isInvalidOTP = false;
  iscurrentSubmited = false;

  isAcceptOrangePayment = false;

  ngOnChanges(changes: SimpleChanges): void {
    this.iscurrentSubmited = changes.isSubmited?.currentValue;
    this.isInvalidOTP = changes.invalidOTP?.currentValue;
    console.log("changes.isSubmited", changes.isSubmited);
  }

  onAcceptOrangePayment() {
    this.isAcceptOrangePayment = true;
  }

  goBack() {
    this.goBackEvent.emit(true);
  }

  onSendOtp(form: NgForm) {
    if (form.valid) {
      this.sendStartPayment.emit(form.value);
    }
  }
}
