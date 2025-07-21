import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { ChapChapContractsRoutingModule } from "./chap-chap-contracts-routing.module";
import { ChapChapContractsComponent } from "./chap-chap-contracts.component";
import { SharedModule } from "&app/@shares/share.module";
import { TranslateLoader, TranslateModule } from "@ngx-translate/core";
import { HttpLoaderFactory } from "&app/app.module";
import { HttpClient } from "@angular/common/http";
import { TranslationService } from "&app/@core/utils";

@NgModule({
  declarations: [ChapChapContractsComponent],
  imports: [
    CommonModule,
    ChapChapContractsRoutingModule,
    SharedModule,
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
export class ChapChapContractsModule {}
