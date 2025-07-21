import { CommonModule } from "@angular/common";
import { Component, EventEmitter, Input, Output } from "@angular/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { TranslateModule } from "@ngx-translate/core";
import { MatChipsModule } from "@angular/material/chips";
import { PaymentMethod } from "&app/agent-modules/models/molo-molo.module";
import { PaymentMethode } from "&app/@core/utils/payments/payment-methode";
import { PaymentMethodeResponse } from "&app/@shares/models/payment.module";

@Component({
  selector: "app-mobile-payment-method-views",
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    MatFormFieldModule,
    MatInputModule,
    MatChipsModule,
  ],
  templateUrl: "./mobile-payment-method-views.component.html",
  styleUrl: "./mobile-payment-method-views.component.scss",
})
export class MobilePaymentMethodViewsComponent {
  @Input() phoneNumber: string;
  @Input() isValideNumber: boolean;
  @Input() isRetrocommissionNumberValid: boolean;

  @Output() paymentmethodeSelected = new EventEmitter<PaymentMethodeResponse>();

  isOrangeSelected = false;
  isMtnSelected = false;
  isWaveSelected = false;
  isMoovSelected = false;

  onSelectedMobilePaiementMethod(value: string) {
    this.isOrangeSelected = value === PaymentMethod.ORANGE;
    this.isMtnSelected = value === PaymentMethod.MTN;
    this.isWaveSelected = value === PaymentMethod.WAVE;
    this.isMoovSelected = value === PaymentMethod.MOOV;

    const paymentMethode = new PaymentMethode(this.phoneNumber, value);

    const paymentData = paymentMethode.methodeSelected();

    this.paymentmethodeSelected.emit(paymentData);
  }
}
