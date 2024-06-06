import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ChapChapPaymentRoutingModule } from "./chap-chap-payment-routing.module";
import { ChapChapPaymentComponent } from "./chap-chap-payment.component";

@NgModule({
  declarations: [ChapChapPaymentComponent],
  imports: [CommonModule, ChapChapPaymentRoutingModule],
})
export class ChapChapPaymentModule {}
