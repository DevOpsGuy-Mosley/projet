import { Component, Input } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { AutoSubscriptionSteperForms } from "../../models/chap-chap-auto.modules";
import { TranslateModule } from "@ngx-translate/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-auto-chap-chap-payment-forms",
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
  ],
  templateUrl: "./auto-chap-chap-payment-forms.component.html",
  styleUrl: "./auto-chap-chap-payment-forms.component.scss",
})
export class AutoChapChapPaymentFormsComponent {
  @Input() subscriptionChapChapForms: FormGroup<AutoSubscriptionSteperForms>;
}
