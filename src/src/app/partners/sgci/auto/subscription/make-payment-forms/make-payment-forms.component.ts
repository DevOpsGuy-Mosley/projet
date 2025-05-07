import { Component, Input } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatChipsModule } from "@angular/material/chips";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatRadioModule } from "@angular/material/radio";
import { MatStepperModule } from "@angular/material/stepper";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-make-payment-forms",
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    TranslateModule,
    MatStepperModule,
    MatChipsModule,
    MatIconModule,
    MatRadioModule,
  ],
  templateUrl: "./make-payment-forms.component.html",
  styleUrl: "./make-payment-forms.component.scss",
})
export class MakePaymentFormsComponent {
  @Input() autoSubscriptionForms: FormGroup;
}
