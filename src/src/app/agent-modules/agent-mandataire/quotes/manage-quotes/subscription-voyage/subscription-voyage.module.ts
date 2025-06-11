import { NgModule } from "@angular/core";
import { CommonModule, CurrencyPipe, DecimalPipe } from "@angular/common";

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
import { MatRadioModule } from "@angular/material/radio";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { PaymentFormsComponent } from "./payment-forms/payment-forms.component";
import { SharedModule } from "../../../../../@shares/share.module";
import { CommonToasterService } from "&app/@core/services/toaster/common-toaster.service";

@NgModule({
  declarations: [
    SubscriptionVoyageComponent,
    TravelInfosFormsComponent,
    ContractInfosComponent,
    FormsSommaryComponent,
    PaymentFormsComponent,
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
    MatCheckboxModule,
    MatIconModule,
    MatDatepickerModule,
    MatExpansionModule,
    MatStepperModule,
    MatRadioModule,
    MatToolbarModule,
    MatInputModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
    ManageQuotesModule,
    SharedModule,
  ],
  providers: [
    TranslationService,
    CommonToasterService,
    DialogService,
    CurrencyPipe,
    DecimalPipe,
    { provide: MAT_DATE_LOCALE, useValue: "fr" },
  ],
})
export class SubscriptionVoyageModule {}
