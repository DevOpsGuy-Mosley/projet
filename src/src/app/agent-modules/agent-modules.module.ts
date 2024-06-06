import { NgModule } from "@angular/core";
import { CommonModule, CurrencyPipe, DecimalPipe } from "@angular/common";
import { MatTableModule } from "@angular/material/table";
import { AgentModulesRoutingModule } from "./agent-modules-routing.module";
import { AgentModulesComponent } from "./agent-modules.component";

import { FaqComponent } from "./faq/faq.component";
import { NavbarComponent } from "./navbar/navbar.component";
import { ChartModule } from "primeng/chart";

import { DropdownModule } from "primeng/dropdown";
import { CustomMaterialModule } from "../@shares/modules/custom-material-ui.module";
import { HeaderbarComponent } from "./headerbar/headerbar.component";
import { PolicyMngpolicyComponent } from "./policies/policy-mngpolicy/policy-mngpolicy.component";
import { ClaimMngclaimComponent } from "./claims/claim-mngclaim/claim-mngclaim.component";
import { MatExpansionModule } from "@angular/material/expansion";
import { TableModule } from "primeng/table";
import { TranslateLoader, TranslateModule } from "@ngx-translate/core";
import { HttpClient, HttpClientModule } from "@angular/common/http";

import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { DlgCommonPaymentStatusComponent } from "./dlg-common-payment-status/dlg-common-payment-status.component";
import { DlgCommonPaymentFailerstatusComponent } from "./dlg-common-payment-failerstatus/dlg-common-payment-failerstatus.component";
import { BreadcrumbModule } from "primeng/breadcrumb";
import { AgentCornerComponent } from "./agent-corner/agent-corner.component";
import { ClaimMngclaimIntApaComponent } from "./claim-mngclaim-int-apa/claim-mngclaim-int-apa.component";
import { ClaimMngclaimIntLifeComponent } from "./claim-mngclaim-int-life/claim-mngclaim-int-life.component";
import { FaqNameListComponent } from "./faq-name-list/faq-name-list.component";
import { HttpLoaderFactory } from "&app/@core/utils";
import { UserService } from "&app/@core/services/user-service";
import { CookieService } from "ngx-cookie-service";
import {
  MAT_CHIPS_DEFAULT_OPTIONS,
  MatChipsModule,
} from "@angular/material/chips";
import { SharedModule } from "../@shares/share.module";
import { DlgCommonPaymentComponent } from "./payments/dlg-common-payment/dlg-common-payment.component";
import { ThousandsSeparatorModule } from "&app/@core/directives";
import { PaymentsContentsComponent } from "./payments/payments-contents/payments-contents.component";
import { CstmzoneCstmpayatagentComponent } from "./customer-zone/cstmzone-cstmpayatagent/cstmzone-cstmpayatagent.component";

@NgModule({
  declarations: [
    AgentModulesComponent,
    FaqComponent,
    NavbarComponent,
    HeaderbarComponent,
    PolicyMngpolicyComponent,
    ClaimMngclaimComponent,
    FaqNameListComponent,
    ClaimMngclaimIntApaComponent,
    ClaimMngclaimIntLifeComponent,
    DlgCommonPaymentStatusComponent,
    DlgCommonPaymentFailerstatusComponent,
    AgentCornerComponent,
    DlgCommonPaymentComponent,
    PaymentsContentsComponent,
    CstmzoneCstmpayatagentComponent,
  ],

  imports: [
    CommonModule,
    CustomMaterialModule,
    AgentModulesRoutingModule,
    ThousandsSeparatorModule,
    DropdownModule,
    MatExpansionModule,
    TableModule,
    MatTableModule,
    FormsModule,
    MatChipsModule,
    ReactiveFormsModule,
    HttpClientModule,
    ChartModule,
    MatProgressSpinnerModule,
    BreadcrumbModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
    SharedModule,
  ],
  providers: [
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
export class AgentModulesModule {}
