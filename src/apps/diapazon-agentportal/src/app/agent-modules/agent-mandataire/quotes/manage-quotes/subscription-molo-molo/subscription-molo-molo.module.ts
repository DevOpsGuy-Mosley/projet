import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { SubscriptionMoloMoloRoutingModule } from "./subscription-molo-molo-routing.module";
import { SubscriptionMoloMoloComponent } from "./subscription-molo-molo.component";
import { ThousandsSeparatorModule } from "&app/@core/directives/thousands-separator/thousands-separator.module";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";

import { MatStepperModule } from "@angular/material/stepper";
import { HttpLoaderFactory, TranslationService } from "&app/@core/utils";
import { HttpClient } from "@angular/common/http";
import { MoloMoloInsuredFormsComponent } from "./molo-molo-insured-forms/molo-molo-insured-forms.component";
import { EmailExistFormComponent } from "./email-exist-form/email-exist-form.component";
import { MoloMoloBeneficiaryFormsComponent } from "./molo-molo-beneficiary-forms/molo-molo-beneficiary-forms.component";
import { MoloMoloSommaryFormsComponent } from "./molo-molo-sommary-forms/molo-molo-sommary-forms.component";
import { MoloMoloPaymentFormsComponent } from "./molo-molo-payment-forms/molo-molo-payment-forms.component";
import { PaymentContext } from "&app/@core/utils/payment-context";

@NgModule({
  declarations: [SubscriptionMoloMoloComponent],
  imports: [
    CommonModule,
    SubscriptionMoloMoloRoutingModule,
    ThousandsSeparatorModule,
    FormsModule,
    ReactiveFormsModule,
    MatStepperModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
    MoloMoloInsuredFormsComponent,
    EmailExistFormComponent,
    MoloMoloBeneficiaryFormsComponent,
    MoloMoloSommaryFormsComponent,
    MoloMoloPaymentFormsComponent,
  ],
  providers: [TranslationService, PaymentContext],
})
export class SubscriptionMoloMoloModule {}
