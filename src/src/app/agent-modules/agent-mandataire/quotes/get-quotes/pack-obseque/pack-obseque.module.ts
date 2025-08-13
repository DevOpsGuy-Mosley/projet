import { NgModule } from "@angular/core";
import { CommonModule, CurrencyPipe, DecimalPipe } from "@angular/common";

import { PackObsequeRoutingModule } from "./pack-obseque-routing.module";
import { PackObsequeComponent } from "./pack-obseque.component";
import { MatStepperModule } from "@angular/material/stepper";
import { ReactiveFormsModule } from "@angular/forms";
import { HttpClient } from "@angular/common/http";

import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { HttpLoaderFactory, TranslationService } from "&app/@core/utils";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { QuotePackObsequeCalculeFormsComponent } from "./quote-pack-obseque-calcule-forms/quote-pack-obseque-calcule-forms.component";
import { QuotePackObsequeViewsComponent } from "./quote-pack-obseque-views/quote-pack-obseque-views.component";

@NgModule({
  declarations: [PackObsequeComponent],
  imports: [
    CommonModule,
    PackObsequeRoutingModule,
    MatStepperModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
    QuotePackObsequeCalculeFormsComponent,
    QuotePackObsequeViewsComponent,
  ],
  providers: [TranslationService, CurrencyPipe, DecimalPipe],
})
export class PackObsequeModule {}
