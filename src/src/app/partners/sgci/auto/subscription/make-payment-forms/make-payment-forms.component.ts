import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { SGCIAutoQuote } from "&app/partners/sgci/modules/auto.modules";
import { AfterViewInit, Component, Input } from "@angular/core";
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
export class MakePaymentFormsComponent implements AfterViewInit {
  @Input() autoSubscriptionForms: FormGroup;
  @Input() viewAutoQuoteResp: SGCIAutoQuote;

  premiumTotalPayer: number;

  constructor(public formateNumbeService: FormateNumbeService) {}

  ngAfterViewInit(): void {
    setTimeout(() => {
      const underwriterMotorObjOffer =
        this.viewAutoQuoteResp?.underwriterMotorObj?.offer;
      this.premiumTotalPayer =
        underwriterMotorObjOffer?.newFormules?.[0]?.premiumTotalPayer;

      this.autoSubscriptionForms.get("makePaymentForms")?.patchValue({
        productName: "Assurance Automobile",
        amountPayable: this.formateNumbeService.handleFormateCurrentNumber(
          this.premiumTotalPayer,
        ),
      });
    }, 2000);
  }
}
