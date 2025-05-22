import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { SubscriptionMoloMoloForms } from "&app/agent-modules/models/molo-molo.module";
import { Component, Input } from "@angular/core";
import { FormGroup, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { TranslateModule } from "@ngx-translate/core";
import { MatChipsModule } from "@angular/material/chips";
import { CommonModule } from "@angular/common";
import { MatStepperModule } from "@angular/material/stepper";
import { MatButtonModule } from "@angular/material/button";

@Component({
  selector: "app-molo-molo-payment-forms",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatFormFieldModule,
    TranslateModule,
    MatChipsModule,
    MatStepperModule,
    MatButtonModule,
  ],
  templateUrl: "./molo-molo-payment-forms.component.html",
  styleUrl: "./molo-molo-payment-forms.component.scss",
})
export class MoloMoloPaymentFormsComponent {
  @Input() subscriptionMoloMoloForms: FormGroup<SubscriptionMoloMoloForms>;
  isValideNumber: any;
  phoneNumber: any;
  isRetrocommissionNumberValid: any;

  isOrangeSelected = false;
  isMtnSelected = false;
  isWaveSelected = false;
  isMoovSelected = false;

  constructor(public formateNumbeService: FormateNumbeService) {}

  onSelectedMobilePaiementMethod(value: string) {
    console.log("value", value);
    this.isOrangeSelected = value === "ORANGE";
    this.isMtnSelected = value === "MTN";
    this.isWaveSelected = value === "WAVE";
    this.isMoovSelected = value === "MOOV";
  }
}
