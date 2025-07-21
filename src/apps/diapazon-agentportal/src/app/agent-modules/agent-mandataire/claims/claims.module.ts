import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { ClaimsComponent } from "../claims/claims.component";
import { ClaimMngclaimInitComponent } from "./claim-mngclaim-init/claim-mngclaim-init.component";
import { ClaimMngclaimInitactiveAccdntAddinjuredComponent } from "./claim-mngclaim-initactive-accdnt-addinjured/claim-mngclaim-initactive-accdnt-addinjured.component";
import { ClaimMngclaimInitactiveAccdntAddphotosComponent } from "./claim-mngclaim-initactive-accdnt-addphotos/claim-mngclaim-initactive-accdnt-addphotos.component";
import { ClaimMngclaimInitactiveAccdntComponent } from "./claim-mngclaim-initactive-accdnt/claim-mngclaim-initactive-accdnt.component";
import { ClaimMngclaimInitactiveContComponent } from "./claim-mngclaim-initactive-cont/claim-mngclaim-initactive-cont.component";
import { ClaimMngclaimInitactivePersonComponent } from "./claim-mngclaim-initactive-person/claim-mngclaim-initactive-person.component";
import { ClaimMngclaimInitactiveStprComponent } from "./claim-mngclaim-initactive-stpr/claim-mngclaim-initactive-stpr.component";
import { ClaimMngclaimViewModifyComponent } from "./claim-mngclaim-view-modify/claim-mngclaim-view-modify.component";
import { ClaimMngclaimViewComponent } from "./claim-mngclaim-view/claim-mngclaim-view.component";
import { ClaimMngclaimIntAutoacdntAddinjuredComponent } from "./claim-mngclaim-int-autoacdnt-addinjured/claim-mngclaim-int-autoacdnt-addinjured.component";
import { ClaimMngclaimIntAutoacdntComponent } from "./claim-mngclaim-int-autoacdnt/claim-mngclaim-int-autoacdnt.component";
import { ClaimMngclaimIntAutocontComponent } from "./claim-mngclaim-int-autocont/claim-mngclaim-int-autocont.component";
import { ClaimMngclaimIntAutopsnlComponent } from "./claim-mngclaim-int-autopsnl/claim-mngclaim-int-autopsnl.component";
import { HttpLoaderFactory, TranslationService } from "&app/@core/utils";
import { CustomMaterialModule } from "&app/@shares/modules/custom-material-ui.module";
import { HttpClientModule, HttpClient } from "@angular/common/http";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatLegacyTableModule as MatTableModule } from "@angular/material/legacy-table";
import { RouterModule } from "@angular/router";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { TableModule } from "primeng/table";
import { AgentCornerRoutingModule } from "../agent-corner/agent-corner-routing.module";
import { CustomerZoneRoutingModule } from "../customer-zone/customer-zone-routing.module";
import { ClaimMngclaimIntAutostprComponent } from "./claim-mngclaim-int-autostpr/claim-mngclaim-int-autostpr.component";
import { MAT_DATE_LOCALE } from "@angular/material/core";
import { ClaimMngclaimIntApaComponent } from "./claim-mngclaim-int-apa/claim-mngclaim-int-apa.component";
import { ClaimMngclaimIntLifeComponent } from "./claim-mngclaim-int-life/claim-mngclaim-int-life.component";
import { ClaimMngclaimComponent } from "./claim-mngclaim/claim-mngclaim.component";

@NgModule({
  declarations: [
    ClaimsComponent,
    ClaimMngclaimViewComponent,
    ClaimMngclaimViewModifyComponent,
    ClaimMngclaimInitComponent,
    ClaimMngclaimInitactiveStprComponent,
    ClaimMngclaimInitactiveContComponent,
    ClaimMngclaimInitactivePersonComponent,
    ClaimMngclaimInitactiveAccdntComponent,
    ClaimMngclaimInitactiveAccdntAddinjuredComponent,
    ClaimMngclaimInitactiveAccdntAddphotosComponent,
    ClaimMngclaimIntAutocontComponent,
    ClaimMngclaimIntAutopsnlComponent,
    ClaimMngclaimIntAutoacdntComponent,
    ClaimMngclaimIntAutoacdntAddinjuredComponent,
    ClaimMngclaimIntAutostprComponent,
    ClaimMngclaimComponent,
    ClaimMngclaimIntApaComponent,
    ClaimMngclaimIntLifeComponent,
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
  exports: [
    ClaimMngclaimIntAutocontComponent,
    ClaimMngclaimIntAutopsnlComponent,
    ClaimMngclaimIntAutoacdntAddinjuredComponent,
  ],
  providers: [TranslationService, { provide: MAT_DATE_LOCALE, useValue: "fr" }],
})
export class ClaimsModule {}
