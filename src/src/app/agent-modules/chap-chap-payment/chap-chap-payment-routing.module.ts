import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { ChapChapPaymentComponent } from "./chap-chap-payment.component";
import { ChapChapAuthorizeGuard } from "&app/@core/guards/chap-chap-authorize/chap-chap-authorize.guard";

const routes: Routes = [
  {
    path: "ChapChap",
    component: ChapChapPaymentComponent,
    canActivate: [ChapChapAuthorizeGuard],
    // children: [
    //   { path: "", redirectTo: "/Agent/Payment/ChapChap", pathMatch: "full" },
    // ],
  },
  { path: "", redirectTo: "/Payment/ChapChap", pathMatch: "full" },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ChapChapPaymentRoutingModule {}
