import { NgModule } from "@angular/core";
import { CommonModule, CurrencyPipe, DecimalPipe } from "@angular/common";

import { MoloMoloRoutingModule } from "./molo-molo-routing.module";
import { MoloMoloComponent } from "./molo-molo.component";
import { MatStepperModule } from "@angular/material/stepper";
import { TranslateLoader, TranslateModule } from "@ngx-translate/core";
import { HttpLoaderFactory, TranslationService } from "&app/@core/utils";
import { HttpClient } from "@angular/common/http";
import { ReactiveFormsModule } from "@angular/forms";
import { QuoteFormComponent } from "./quote-form/quote-form.component";
import { MatInputModule } from "@angular/material/input";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatOptionModule } from "@angular/material/core";
import { MatSelectModule } from "@angular/material/select";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatButtonModule } from "@angular/material/button";
import { QuoteSaveViewComponent } from "./quote-save-view/quote-save-view.component";
import { TableModule } from "primeng/table";
import { MoloMoloQuoteComponent } from "./molo-molo-quote/molo-molo-quote.component";
import { RouterModule } from "@angular/router";
import { ThousandsSeparatorModule } from "&app/@core/directives/thousands-separator";

@NgModule({
  declarations: [
    MoloMoloComponent,
    MoloMoloQuoteComponent,
    QuoteFormComponent,
    QuoteSaveViewComponent,
  ],
  imports: [
    CommonModule,
    RouterModule,
    MoloMoloRoutingModule,
    MatStepperModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatOptionModule,
    MatDatepickerModule,
    MatButtonModule,
    TableModule,
    ThousandsSeparatorModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
  ],
  providers: [TranslationService, CurrencyPipe, DecimalPipe],
})
export class MoloMoloModule {}
