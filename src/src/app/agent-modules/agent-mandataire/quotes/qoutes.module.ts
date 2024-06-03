import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { QoutesRoutingModule } from "./qoutes-routing.module";

import { HttpLoaderFactory } from "&app/@core/utils";
import { CustomMaterialModule } from "&app/@shares/modules/custom-material-ui.module";
import { HttpClientModule, HttpClient } from "@angular/common/http";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatLegacyTableModule as MatTableModule } from "@angular/material/legacy-table";
import { RouterModule } from "@angular/router";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { TableModule } from "primeng/table";
import { QoutesComponent } from "./qoutes.component";
import { QuoteGetquoteProtectaConcludepopupComponent } from "./get-quotes/quote-getquote-protecta-concludepopup/quote-getquote-protecta-concludepopup.component";
import { QuoteGetquoteSuccesspopupComponent } from "./get-quotes/quote-getquote-successpopup/quote-getquote-successpopup.component";

@NgModule({
  declarations: [
    QoutesComponent,
    QuoteGetquoteProtectaConcludepopupComponent,
    QuoteGetquoteSuccesspopupComponent,
  ],

  imports: [
    CommonModule,
    QoutesRoutingModule,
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
  ],
})
export class QoutesModule {}
