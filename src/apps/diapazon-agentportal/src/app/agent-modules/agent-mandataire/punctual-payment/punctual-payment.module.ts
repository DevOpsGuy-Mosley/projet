import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { PunctualPaymentRoutingModule } from "./punctual-payment-routing.module";
import { TranslationService } from "&app/@core/utils";
import { HttpLoaderFactory } from "&app/app.module";
import { CustomMaterialModule } from "&app/@shares/modules/custom-material-ui.module";
import { HttpClientModule, HttpClient } from "@angular/common/http";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatLegacyTableModule as MatTableModule } from "@angular/material/legacy-table";
import { RouterModule } from "@angular/router";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { TableModule } from "primeng/table";
import { PunctualPaymentComponent } from "./punctual-payment.component";
import { PunctalpaySummaryValidationComponent } from "./punctalpay-summary-validation/punctalpay-summary-validation.component";
import { PunctualpayInfocontractComponent } from "./punctualpay-infocontract/punctualpay-infocontract.component";
import { PunctualpaySearchComponent } from "./punctualpay-search/punctualpay-search.component";
import { PunctualpayStepperComponent } from "./punctualpay-stepper/punctualpay-stepper.component";
import { PuntualpayPayinfoComponent } from "./puntualpay-payinfo/puntualpay-payinfo.component";
import { PuntualpayPaysummaryComponent } from "./puntualpay-paysummary/puntualpay-paysummary.component";
import { PuntualpaySummaryComponent } from "./puntualpay-summary/puntualpay-summary.component";
import { MAT_DATE_LOCALE } from "@angular/material/core";
import { SharedModule } from "../../../@shares/share.module";

@NgModule({
  declarations: [
    PunctualPaymentComponent,
    PunctualpaySearchComponent,
    PunctualpayStepperComponent,
    PunctualpayInfocontractComponent,
    PuntualpayPayinfoComponent,
    PuntualpaySummaryComponent,
    PuntualpayPaysummaryComponent,
    PunctalpaySummaryValidationComponent,
  ],
  imports: [
    CommonModule,
    PunctualPaymentRoutingModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    CustomMaterialModule,
    TableModule,
    MatTableModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
    SharedModule,
  ],
  providers: [TranslationService, { provide: MAT_DATE_LOCALE, useValue: "fr" }],
})
export class PunctualPaymentModule {}
