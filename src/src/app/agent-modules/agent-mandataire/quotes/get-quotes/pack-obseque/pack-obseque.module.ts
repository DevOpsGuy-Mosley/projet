import { NgModule } from "@angular/core";
import { CommonModule, CurrencyPipe, DecimalPipe } from "@angular/common";

import { PackObsequeRoutingModule } from "./pack-obseque-routing.module";
import { PackObsequeComponent } from "./pack-obseque.component";

import { HttpClient } from "@angular/common/http";

import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { HttpLoaderFactory, TranslationService } from "&app/@core/utils";
@NgModule({
  declarations: [PackObsequeComponent],
  imports: [
    CommonModule,
    PackObsequeRoutingModule,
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
export class PackObsequeModule {}
