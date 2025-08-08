import { NgModule } from "@angular/core";
import { CommonModule, CurrencyPipe, DecimalPipe } from "@angular/common";
import { ChapChapPaymentRoutingModule } from "./chap-chap-payment-routing.module";
import { ChapChapPaymentComponent } from "./chap-chap-payment.component";
import { TranslateLoader, TranslateModule } from "@ngx-translate/core";
import { HttpLoaderFactory } from "&app/app.module";
import { HttpClient, HttpClientModule } from "@angular/common/http";
import { ReactiveFormsModule } from "@angular/forms";
import { MatDialogModule } from "@angular/material/dialog";
import { ThousandsSeparatorModule } from "&app/@core/directives";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { TranslationService } from "&app/@core/utils";
import { MAT_DATE_LOCALE } from "@angular/material/core";
import { SubscriptionFormsContentComponent } from "./subscription-forms-content/subscription-forms-content.component";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { PaymentFormsContentComponent } from "./payment-forms-content/payment-forms-content.component";
import { MatDividerModule } from "@angular/material/divider";
import { MatChipsModule } from "@angular/material/chips";
import { CdkAccordionModule } from "@angular/cdk/accordion";
import { SharedModule } from "&app/@shares/share.module";
import { MessageService } from "primeng/api";
import { CheckedValableAcountModaleComponent } from "../checked-valable-acount-modale/checked-valable-acount-modale.component";

import { MatAutocompleteModule } from "@angular/material/autocomplete";
import { MatSelectModule } from "@angular/material/select";
import { MobilePaymentMethodViewsComponent } from "../../../@shares/components/mobile-payment-method-views/mobile-payment-method-views.component";

@NgModule({
  declarations: [
    ChapChapPaymentComponent,
    SubscriptionFormsContentComponent,
    PaymentFormsContentComponent,
    CheckedValableAcountModaleComponent,
  ],
  imports: [
    CommonModule,
    ChapChapPaymentRoutingModule,
    ReactiveFormsModule,
    ThousandsSeparatorModule,
    MatAutocompleteModule,
    MatButtonModule,
    MatDividerModule,
    MatIconModule,
    MatInputModule,
    MatChipsModule,
    CdkAccordionModule,
    MatDialogModule,
    HttpClientModule,
    MatSelectModule,
    SharedModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
    MobilePaymentMethodViewsComponent,
  ],
  providers: [
    TranslationService,
    ValidateDateOfBirthService,
    MessageService,
    CurrencyPipe,
    HttpClient,
    DecimalPipe,
    { provide: MAT_DATE_LOCALE, useValue: "fr" },
  ],
})
export class ChapChapPaymentModule {}
