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
          import("./chap-chap-payment/chap-chap-payment.module").then(
            (m) => m.ChapChapPaymentModule,
          ),
      },
      {
        path: "Payment",
        loadChildren: () =>
          import("./chap-chap-payment/chap-chap-payment.module").then(
            (m) => m.ChapChapPaymentModule,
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
