import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { SubscriptionMrhRoutingModule } from "./subscription-mrh-routing.module";
import { SubscriptionMrhComponent } from "./subscription-mrh.component";
import { ReactiveFormsModule } from "@angular/forms";
import { MatStepperModule } from "@angular/material/stepper";
import { HttpLoaderFactory } from "&app/app.module";
import { HttpClient } from "@angular/common/http";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { ManageQuotesModule } from "../manage-quotes.module";
import { MrhInsuredInformationComponent } from "./mrh-insured-information/mrh-insured-information.component";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatIconModule } from "@angular/material/icon";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatButtonModule } from "@angular/material/button";
import { MatRadioModule } from "@angular/material/radio";
import { MAT_DATE_LOCALE, MatNativeDateModule } from "@angular/material/core";
import { MainInsuredQuestionnaireComponent } from "./main-insured-questionnaire/main-insured-questionnaire.component";
import { MrhSubscriptionFormsSummaryComponent } from "./mrh-subscription-forms-summary/mrh-subscription-forms-summary.component";
import { MatExpansionModule } from "@angular/material/expansion";
import { AngularSignaturePadModule } from "@almothafar/angular-signature-pad";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MrhSubscriptionPaiementComponent } from "./mrh-subscription-paiement/mrh-subscription-paiement.component";
import { SharedModule } from "../../../../../@shares/share.module";

@NgModule({
  declarations: [
    SubscriptionMrhComponent,
    MrhInsuredInformationComponent,
    MainInsuredQuestionnaireComponent,
    MrhSubscriptionFormsSummaryComponent,
    MrhSubscriptionPaiementComponent,
  ],
  providers: [TranslationService, { provide: MAT_DATE_LOCALE, useValue: "fr" }],
  imports: [
    CommonModule,
    SubscriptionMrhRoutingModule,
    ReactiveFormsModule,
    MatStepperModule,
    MatFormFieldModule,
    MatSelectModule,
    MatIconModule,
    MatInputModule,
    ManageQuotesModule,
    MatDatepickerModule,
    MatToolbarModule,
    MatButtonModule,
    MatRadioModule,
    MatNativeDateModule,
    MatToolbarModule,
    MatExpansionModule,
    MatCheckboxModule,
    AngularSignaturePadModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
    SharedModule,
  ],
})
export class SubscriptionMrhModule {}
