import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { SubscriptionVoyageRoutingModule } from "./subscription-voyage-routing.module";
import { SubscriptionVoyageComponent } from "./subscription-voyage.component";
import { ThousandsSeparatorModule } from "&app/@core/directives";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { HttpLoaderFactory } from "&app/app.module";
import { HttpClient } from "@angular/common/http";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { TranslationService } from "&app/@core/utils";
import { MAT_DATE_LOCALE, MatNativeDateModule } from "@angular/material/core";
import { MatButtonModule } from "@angular/material/button";
import { MatSelectModule } from "@angular/material/select";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatProgressBarModule } from "@angular/material/progress-bar";
import { MatStepperModule } from "@angular/material/stepper";
import { ManageQuotesModule } from "../manage-quotes.module";

@NgModule({
  declarations: [SubscriptionVoyageComponent],
  imports: [
    CommonModule,
    SubscriptionVoyageRoutingModule,
    ThousandsSeparatorModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    MatSelectModule,
    MatButtonModule,
    MatNativeDateModule,
    MatDatepickerModule,
    MatStepperModule,
    MatProgressBarModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
    ManageQuotesModule,
  ],
  providers: [TranslationService, { provide: MAT_DATE_LOCALE, useValue: "fr" }],
})
export class SubscriptionVoyageModule {}
