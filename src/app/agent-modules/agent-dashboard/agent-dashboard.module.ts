import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { AgentDashboardRoutingModule } from "./agent-dashboard-routing.module";
import { AgentDashboardComponent } from "./agent-dashboard.component";
import { ChartModule } from "primeng/chart";

import { TranslateLoader, TranslateModule } from "@ngx-translate/core";
import { HttpLoaderFactory, TranslationService } from "&app/@core/utils";
import { HttpClient } from "@angular/common/http";
import { CustomMaterialModule } from "&app/custom-material-ui/custom-material-ui.module";
import { CookieService } from "ngx-cookie-service";

@NgModule({
  declarations: [AgentDashboardComponent],
  imports: [
    CommonModule,
    AgentDashboardRoutingModule,
    ChartModule,
    CustomMaterialModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
  ],
  providers: [TranslationService, CookieService],
})
export class AgentDashboardModule {}
