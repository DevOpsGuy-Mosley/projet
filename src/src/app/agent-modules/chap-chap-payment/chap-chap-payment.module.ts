import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ChapChapPaymentRoutingModule } from "./chap-chap-payment-routing.module";
import { ChapChapPaymentComponent } from "./chap-chap-payment.component";
import { TranslateLoader, TranslateModule } from "@ngx-translate/core";
import { HttpLoaderFactory } from "&app/app.module";
import { HttpClient } from "@angular/common/http";

@NgModule({
  declarations: [ChapChapPaymentComponent],
  imports: [
    CommonModule,
    ChapChapPaymentRoutingModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
  ],
})
export class ChapChapPaymentModule {}
