import { NgModule } from "@angular/core";
import { CommonModule, CurrencyPipe, DecimalPipe } from "@angular/common";

import { AgentMandataireRoutingModule } from "./agent-mandataire-routing.module";
import { AgentMandataireComponent } from "./agent-mandataire.component";
import { HttpLoaderFactory } from "&app/app.module";
import { HttpClient, HttpClientModule } from "@angular/common/http";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { FaqNameListComponent } from "./faq-name-list/faq-name-list.component";
import { FaqComponent } from "./faq/faq.component";
import { ThousandsSeparatorModule } from "&app/@core/directives";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import {
  MAT_CHIPS_DEFAULT_OPTIONS,
  MatChipsModule,
} from "@angular/material/chips";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { MatTableModule } from "@angular/material/table";
import { BreadcrumbModule } from "primeng/breadcrumb";
import { ChartModule } from "primeng/chart";
import { DropdownModule } from "primeng/dropdown";
import { TableModule } from "primeng/table";
import { UserService } from "&app/@core/services/user-service";
import { CookieService } from "ngx-cookie-service";
import { MatListModule } from "@angular/material/list";
import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { DlgCommonPaymentFailerstatusComponent } from "./payments/dlg-common-payment-failerstatus/dlg-common-payment-failerstatus.component";
import { DlgCommonPaymentStatusComponent } from "./payments/dlg-common-payment-status/dlg-common-payment-status.component";
import { DlgCommonPaymentComponent } from "./payments/dlg-common-payment/dlg-common-payment.component";
import { PaymentsContentsComponent } from "./payments/payments-contents/payments-contents.component";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatIconModule } from "@angular/material/icon";
import { SharedModule } from "&app/@shares/share.module";

@NgModule({
  declarations: [
    AgentMandataireComponent,
    FaqComponent,
    FaqNameListComponent,
    DlgCommonPaymentStatusComponent,
    DlgCommonPaymentFailerstatusComponent,
    DlgCommonPaymentComponent,
    PaymentsContentsComponent,
  ],
  imports: [
    CommonModule,
    AgentMandataireRoutingModule,
    ThousandsSeparatorModule,
    DropdownModule,
    MatExpansionModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    TableModule,
    MatTableModule,
    FormsModule,
    MatChipsModule,
    ReactiveFormsModule,
    HttpClientModule,
    ChartModule,
    MatProgressSpinnerModule,
    BreadcrumbModule,
    MatListModule,
    SharedModule,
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
    CurrencyPipe,
    UserService,
    DecimalPipe,
    CookieService,
    {
      provide: MAT_CHIPS_DEFAULT_OPTIONS,
      useValue: {},
    },
  ],
})
export class AgentMandataireModule {}
