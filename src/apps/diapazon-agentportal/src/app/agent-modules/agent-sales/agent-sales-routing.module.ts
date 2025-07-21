import { ChapChapAuthorizeGuard } from "&app/@core/guards/chap-chap-authorize/chap-chap-authorize.guard";
import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AgentSalesComponent } from "./agent-sales.component";
import { ChapChapDashboardComponent } from "./chap-chap-dashboard/chap-chap-dashboard.component";

const routes: Routes = [
  {
    path: "",
    component: AgentSalesComponent,
    canActivate: [ChapChapAuthorizeGuard],
    children: [
      {
        path: "",
        pathMatch: "full",
        component: ChapChapDashboardComponent,
      },
      {
        path: "ChapChapMoto",
        loadChildren: () =>
          import("./chap-chap-moto/chap-chap-payment.module").then(
            (m) => m.ChapChapPaymentModule,
          ),
      },
      {
        path: "ChapChapAuto",
        loadChildren: () =>
          import("./chap-chap-auto/chap-chap-auto.module").then(
            (m) => m.ChapChapAutoModule,
          ),
      },
      {
        path: "ChapChapContracts",
        loadChildren: () =>
          import("./chap-chap-contracts/chap-chap-contracts.module").then(
            (m) => m.ChapChapContractsModule,
          ),
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AgentSalesRoutingModule {}
