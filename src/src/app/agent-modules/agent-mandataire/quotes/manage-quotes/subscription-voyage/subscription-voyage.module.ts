import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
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
import { MatStepperModule } from "@angular/material/stepper";
import { ManageQuotesModule } from "../manage-quotes.module";
import { TravelInfosFormsComponent } from "./travel-infos-forms/travel-infos-forms.component";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatIconModule } from "@angular/material/icon";
import { ContractInfosComponent } from "./contract-infos/contract-infos.component";
import { FormsSommaryComponent } from "./forms-sommary/forms-sommary.component";
import { MatExpansionModule } from "@angular/material/expansion";

@NgModule({
  declarations: [
    SubscriptionVoyageComponent,
    TravelInfosFormsComponent,
    ContractInfosComponent,
    FormsSommaryComponent,
  ],
  imports: [
    CommonModule,
    SubscriptionVoyageRoutingModule,
    ThousandsSeparatorModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    MatSelectModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatNativeDateModule,
    MatIconModule,
    MatDatepickerModule,
    MatExpansionModule,
    MatStepperModule,
    MatToolbarModule,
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
