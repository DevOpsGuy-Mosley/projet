import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { ChapChapPaymentComponent } from "./chap-chap-payment.component";

const routes: Routes = [
  {
    path: "",
    component: ChapChapPaymentComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ChapChapPaymentRoutingModule {}
