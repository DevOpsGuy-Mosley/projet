import { NgModule } from "@angular/core";
import { CommonModule, CurrencyPipe, DecimalPipe } from "@angular/common";
import { MatTableModule } from "@angular/material/table";
import { AgentModulesRoutingModule } from "./agent-modules-routing.module";
import { AgentModulesComponent } from "./agent-modules.component";

import { NavbarComponent } from "./navbar/navbar.component";
import { ChartModule } from "primeng/chart";

import { DropdownModule } from "primeng/dropdown";
import { CustomMaterialModule } from "../@shares/modules/custom-material-ui.module";
import { HeaderbarComponent } from "./headerbar/headerbar.component";
import { PolicyMngpolicyComponent } from "./agent-mandataire/policies/policy-mngpolicy/policy-mngpolicy.component";
import { ClaimMngclaimComponent } from "./agent-mandataire/claims/claim-mngclaim/claim-mngclaim.component";
import { MatExpansionModule } from "@angular/material/expansion";
import { TableModule } from "primeng/table";
import { TranslateLoader, TranslateModule } from "@ngx-translate/core";
import { HttpClient, HttpClientModule } from "@angular/common/http";

import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { DlgCommonPaymentStatusComponent } from "./agent-mandataire/payments/dlg-common-payment-status/dlg-common-payment-status.component";
import { DlgCommonPaymentFailerstatusComponent } from "./agent-mandataire/payments/dlg-common-payment-failerstatus/dlg-common-payment-failerstatus.component";
import { BreadcrumbModule } from "primeng/breadcrumb";
import { AgentCornerComponent } from "./agent-mandataire/agent-corner/agent-corner.component";
import { ClaimMngclaimIntApaComponent } from "./agent-mandataire/claims/claim-mngclaim-int-apa/claim-mngclaim-int-apa.component";
import { ClaimMngclaimIntLifeComponent } from "./agent-mandataire/claims/claim-mngclaim-int-life/claim-mngclaim-int-life.component";
import { HttpLoaderFactory } from "&app/@core/utils";
import { UserService } from "&app/@core/services/user-service";
import { CookieService } from "ngx-cookie-service";
import {
  MAT_CHIPS_DEFAULT_OPTIONS,
  MatChipsModule,
} from "@angular/material/chips";
import { SharedModule } from "../@shares/share.module";
import { ThousandsSeparatorModule } from "&app/@core/directives";
import { CstmzoneCstmpayatagentComponent } from "./agent-mandataire/customer-zone/cstmzone-cstmpayatagent/cstmzone-cstmpayatagent.component";

@NgModule({
  declarations: [
    AgentModulesComponent,
    NavbarComponent,
    HeaderbarComponent,
    PolicyMngpolicyComponent,
    AgentCornerComponent,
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
