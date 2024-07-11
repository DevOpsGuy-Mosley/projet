import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { ChapChapPaymentComponent } from "./chap-chap-payment.component";
import { ChapChapAuthorizeGuard } from "&app/@core/guards/chap-chap-authorize/chap-chap-authorize.guard";
import { ChapChapContractsComponent } from "./chap-chap-contracts/chap-chap-contracts.component";

const routes: Routes = [
  {
    path: "",
    canActivate: [ChapChapAuthorizeGuard],
    children: [
      { path: "", redirectTo: "/Payment/ChapChap", pathMatch: "full" },
      { path: "ChapChap", component: ChapChapPaymentComponent },
      { path: "ChapChapContracts", component: ChapChapContractsComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ChapChapPaymentRoutingModule {}
