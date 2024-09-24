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
import { CheckedValableAcountModaleComponent } from "./checked-valable-acount-modale/checked-valable-acount-modale.component";
import { ChapChapContractsComponent } from "./chap-chap-contracts/chap-chap-contracts.component";
import { MatTableModule } from "@angular/material/table";
import { TableModule } from "primeng/table";
import { MatAutocompleteModule } from "@angular/material/autocomplete";
import { MatSelectModule } from "@angular/material/select";

@NgModule({
  declarations: [
    ChapChapPaymentComponent,
    SubscriptionFormsContentComponent,
    PaymentFormsContentComponent,
    CheckedValableAcountModaleComponent,
    ChapChapContractsComponent,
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
    TableModule,
    MatTableModule,
    MatSelectModule,
    SharedModule,
    TranslateModule.forChild({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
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
