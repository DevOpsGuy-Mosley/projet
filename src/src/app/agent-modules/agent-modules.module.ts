import { NgModule } from "@angular/core";
import { CommonModule, CurrencyPipe, DecimalPipe } from "@angular/common";
import { MatLegacyTableModule as MatTableModule } from "@angular/material/legacy-table";
import { AgentModulesRoutingModule } from "./agent-modules-routing.module";
import { AgentModulesComponent } from "./agent-modules.component";

import { NavbarComponent } from "./navbar/navbar.component";
import { ChartModule } from "primeng/chart";

import { DropdownModule } from "primeng/dropdown";
import { CustomMaterialModule } from "../@shares/modules/custom-material-ui.module";
import { HeaderbarComponent } from "./headerbar/headerbar.component";
import { PolicyMngpolicyComponent } from "./agent-mandataire/policies/policy-mngpolicy/policy-mngpolicy.component";
import { MatExpansionModule } from "@angular/material/expansion";
import { TableModule } from "primeng/table";
import { TranslateLoader, TranslateModule } from "@ngx-translate/core";
import { HttpClient, HttpClientModule } from "@angular/common/http";

import { FormsModule, ReactiveFormsModule } from "@angular/forms";
<<<<<<< HEAD
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
=======
import { MatLegacyProgressSpinnerModule as MatProgressSpinnerModule } from "@angular/material/legacy-progress-spinner";
import { DlgCommonPaymentStatusComponent } from "./dlg-common-payment-status/dlg-common-payment-status.component";
import { DlgCommonPaymentFailerstatusComponent } from "./dlg-common-payment-failerstatus/dlg-common-payment-failerstatus.component";
>>>>>>> a1d6890c (refactor(update-to-15): updated angular 14 to 15)
import { BreadcrumbModule } from "primeng/breadcrumb";
import { AgentCornerComponent } from "./agent-mandataire/agent-corner/agent-corner.component";

import { HttpLoaderFactory } from "&app/@core/utils";
import { UserService } from "&app/@core/services/user-service";
import { CookieService } from "ngx-cookie-service";
import {
  MAT_LEGACY_CHIPS_DEFAULT_OPTIONS as MAT_CHIPS_DEFAULT_OPTIONS,
  MatLegacyChipsModule as MatChipsModule,
} from "@angular/material/legacy-chips";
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
