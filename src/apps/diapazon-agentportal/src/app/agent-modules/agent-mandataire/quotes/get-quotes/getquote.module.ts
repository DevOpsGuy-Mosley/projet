import { NgModule } from "@angular/core";
import { CommonModule, CurrencyPipe, DecimalPipe } from "@angular/common";

import { GetquoteRoutingModule } from "./getquote-routing.module";
import { GetquoteComponent } from "./getquote.component";
import { TranslationService } from "&app/@core/utils";
import { HttpLoaderFactory } from "&app/app.module";
import { CustomMaterialModule } from "&app/@shares/modules/custom-material-ui.module";
import { HttpClientModule, HttpClient } from "@angular/common/http";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { TableModule } from "primeng/table";
import { QuoteGetquoteEtudesStepperComponent } from "./quote-getquote-etudes-stepper/quote-getquote-etudes-stepper.component";
import { QuoteGetquoteRetraiteStepperComponent } from "./quote-getquote-retraite-stepper/quote-getquote-retraite-stepper.component";
import { QuoteGetquoteSolidasStepperComponent } from "./quote-getquote-solidas-stepper/quote-getquote-solidas-stepper.component";
import { QuoteGetquoteComponent } from "./quote-getquote/quote-getquote.component";
import { QuoteGetquoteEtudesSubscriptionComponent } from "./quote-getquote-etudes-subscription/quote-getquote-etudes-subscription.component";
import { QuoteGetquoteEtudesViewquoteComponent } from "./quote-getquote-etudes-viewquote/quote-getquote-etudes-viewquote.component";
import { QuoteGetquoteProtectaStepperComponent } from "./quote-getquote-protecta-stepper/quote-getquote-protecta-stepper.component";
import { QuoteGetquoteProtectaSubscriptionComponent } from "./quote-getquote-protecta-subscription/quote-getquote-protecta-subscription.component";
import { QuoteGetquoteProtectaViewquoteComponent } from "./quote-getquote-protecta-viewquote/quote-getquote-protecta-viewquote.component";
import { QuoteGetquoteSolidasSubscriptionComponent } from "./quote-getquote-solidas-subscription/quote-getquote-solidas-subscription.component";
import { QuoteGetquoteSolidasViewquoteComponent } from "./quote-getquote-solidas-viewquote/quote-getquote-solidas-viewquote.component";
import { QuoteGetquoteRetraiteSubscriptionComponent } from "./quote-getquote-retraite-subscription/quote-getquote-retraite-subscription.component";
import { QuoteGetquoteRetraiteViewquoteComponent } from "./quote-getquote-retraite-viewquote/quote-getquote-retraite-viewquote.component";
import { QuoteGetquoteApaStepperComponent } from "./quote-getquote-apa-stepper/quote-getquote-apa-stepper.component";
import { QuoteGetquoteApaSubscriptionComponent } from "./quote-getquote-apa-subscription/quote-getquote-apa-subscription.component";
import { QuoteGetquoteApaViewquoteComponent } from "./quote-getquote-apa-viewquote/quote-getquote-apa-viewquote.component";
import { QuoteGetquoteAutoStepperComponent } from "./quote-getquote-auto-stepper/quote-getquote-auto-stepper.component";
import { QuoteGetquoteAutoSubscriptionComponent } from "./quote-getquote-auto-subscription/quote-getquote-auto-subscription.component";
import { QuoteGetquoteAutoViewquoteComponent } from "./quote-getquote-auto-viewquote/quote-getquote-auto-viewquote.component";
import { QuoteCreatingConditionsDialogComponent } from "./quote-creating-conditions-dialog/quote-creating-conditions-dialog.component";
import { QuoteCustomerStepperComponent } from "./quote-customer-stepper/quote-customer-stepper.component";
import { StandartDialogComponent } from "./standart-dialog/standart-dialog.component";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { EditLeadToCustomerComponent } from "./edit-lead-to-customer/edit-lead-to-customer.component";
import { MAT_DATE_LOCALE } from "@angular/material/core";
import { MatDialogModule } from "@angular/material/dialog";
import { MatTableModule } from "@angular/material/table";
import { MatBadgeModule } from "@angular/material/badge";
import { MatTooltipModule } from "@angular/material/tooltip";

@NgModule({
  declarations: [
    GetquoteComponent,
    QuoteGetquoteComponent,
    QuoteGetquoteAutoStepperComponent,
    QuoteGetquoteEtudesStepperComponent,
    QuoteGetquoteProtectaStepperComponent,
    QuoteGetquoteSolidasStepperComponent,
    QuoteGetquoteRetraiteStepperComponent,
    QuoteGetquoteEtudesSubscriptionComponent,
    QuoteGetquoteSolidasSubscriptionComponent,
    QuoteGetquoteSolidasViewquoteComponent,
    QuoteGetquoteRetraiteSubscriptionComponent,
    QuoteGetquoteRetraiteViewquoteComponent,
    QuoteGetquoteApaSubscriptionComponent,
    QuoteGetquoteApaViewquoteComponent,
    QuoteGetquoteApaStepperComponent,
    QuoteGetquoteAutoSubscriptionComponent,
    QuoteGetquoteAutoViewquoteComponent,
    QuoteGetquoteProtectaSubscriptionComponent,
    QuoteGetquoteProtectaViewquoteComponent,
    QuoteGetquoteEtudesViewquoteComponent,
    QuoteCreatingConditionsDialogComponent,
    QuoteCustomerStepperComponent,
    StandartDialogComponent,
    EditLeadToCustomerComponent,
  ],
  imports: [
    CommonModule,
    GetquoteRoutingModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    CustomMaterialModule,
    MatBadgeModule,
    MatTooltipModule,
    TableModule,
    MatTableModule,
    MatDialogModule,
    TranslateModule.forChild(),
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
    CurrencyPipe,
    DecimalPipe,
    { provide: MAT_DATE_LOCALE, useValue: "fr" },
  ],
  exports: [QuoteCustomerStepperComponent],
})
export class GetquoteModule {}
