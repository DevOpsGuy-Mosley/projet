import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { AgentCornerRoutingModule } from "./agent-corner-routing.module";
import { HttpLoaderFactory, TranslationService } from "&app/@core/utils";
import { CustomMaterialModule } from "&app/custom-material-ui/custom-material-ui.module";
import { HttpClientModule, HttpClient } from "@angular/common/http";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatTableModule } from "@angular/material/table";
import { RouterModule } from "@angular/router";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { TableModule } from "primeng/table";
import { CustomerZoneRoutingModule } from "../customer-zone/customer-zone-routing.module";
import { AgntcrnrConectreqComponent } from "./agntcrnr-conectreq/agntcrnr-conectreq.component";
import { AgntcrnrCstmrmtngsComponent } from "./agntcrnr-cstmrmtngs/agntcrnr-cstmrmtngs.component";
import { AgntcrnrMngnotifyComponent } from "./agntcrnr-mngnotify/agntcrnr-mngnotify.component";
import { AgntcrnrPayclctComponent } from "./agntcrnr-payclct/agntcrnr-payclct.component";

@NgModule({
  declarations: [
    AgntcrnrConectreqComponent,
    AgntcrnrCstmrmtngsComponent,
    AgntcrnrPayclctComponent,
    AgntcrnrMngnotifyComponent,
  ],
  imports: [
    CommonModule,
    AgentCornerRoutingModule,
    RouterModule,
    CustomerZoneRoutingModule,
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
  ],
  providers: [TranslationService],
})
export class AgentCornerModule {}
