import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AgentModulesComponent } from "./agent-modules.component";

import { Error500PagesComponent } from "&app/@shares/components";
import { AgentAuthorizeGuard } from "&app/@core/guards/agent-authorize/agent-authorize.guard";

const routes: Routes = [
  {
    path: "",
    component: AgentModulesComponent,
    canActivate: [AgentAuthorizeGuard],
    children: [
      { path: "", redirectTo: "/Auth/Login", pathMatch: "full" },
      {
        path: "Mandataire",
        loadChildren: () =>
          import("./agent-mandataire/agent-mandataire.module").then(
            (m) => m.AgentMandataireModule,
          ),
      },
      {
        path: "Payment",
        loadChildren: () =>
          import("./agent-sales/chap-chap-moto/chap-chap-payment.module").then(
            (m) => m.ChapChapPaymentModule,
          ),
      },
      {
        path: "AgentSales",
        loadChildren: () =>
          import("./agent-sales/agent-sales.module").then(
            (m) => m.AgentSalesModule,
          ),
      },

      {
        path: "Error500Pages",
        component: Error500PagesComponent,
      },

      //Leads
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AgentModulesRoutingModule {}
