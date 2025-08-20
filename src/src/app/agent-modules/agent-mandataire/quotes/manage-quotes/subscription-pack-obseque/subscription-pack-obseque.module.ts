import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { SubscriptionPackObsequeRoutingModule } from "./subscription-pack-obseque-routing.module";
import { SubscriptionPackObsequeComponent } from "./subscription-pack-obseque.component";
import { MatStepperModule } from "@angular/material/stepper";
import { ReactiveFormsModule } from "@angular/forms";
import { HttpLoaderFactory } from "&app/app.module";
import { HttpClient } from "@angular/common/http";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { SubscriberFormsComponent } from "./subscriber-forms/subscriber-forms.component";
import { TranslationService } from "&app/@core/utils";
import { InsuredMedicalQuestionnaireComponent } from "./insured-medical-questionnaire/insured-medical-questionnaire.component";
import { SubscriptionSommaryFormsComponent } from "./subscription-sommary-forms/subscription-sommary-forms.component";
import { SubscriptionInsuranceInformationComponent } from "./subscription-insurance-information/subscription-insurance-information.component";
import { SubscriptionPaimentFormsComponent } from "../../../../../@shares/components/subscription-paiment-forms/subscription-paiment-forms.component";

@NgModule({
  declarations: [SubscriptionPackObsequeComponent],
  imports: [
    CommonModule,
    SubscriptionPackObsequeRoutingModule,
    MatStepperModule,
    ReactiveFormsModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
    SubscriberFormsComponent,
    InsuredMedicalQuestionnaireComponent,
    SubscriptionSommaryFormsComponent,
    SubscriptionInsuranceInformationComponent,
    SubscriptionPaimentFormsComponent,
  ],
  providers: [TranslationService],
})
export class SubscriptionPackObsequeModule {}
