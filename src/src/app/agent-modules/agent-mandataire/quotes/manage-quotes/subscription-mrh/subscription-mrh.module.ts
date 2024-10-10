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
import { MatNativeDateModule } from "@angular/material/core";
import { MainInsuredQuestionnaireComponent } from "./main-insured-questionnaire/main-insured-questionnaire.component";

@NgModule({
  declarations: [
    SubscriptionMrhComponent,
    MrhInsuredInformationComponent,
    MainInsuredQuestionnaireComponent,
  ],
  providers: [TranslationService],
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
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
  ],
})
export class SubscriptionMrhModule {}
