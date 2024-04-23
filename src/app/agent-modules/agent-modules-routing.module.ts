import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AgentModulesComponent } from "./agent-modules.component";
import { FaqComponent } from "./faq/faq.component";

import { FaqNameListComponent } from "./faq-name-list/faq-name-list.component";
import { PaymenttabGuard } from "./Guards/paymenttab.guard";
import { AuthorizeGuardGuard } from "../@core/guards/authorize-guard.guard";
import { CstmzoneCstmpayatagentComponent } from "./customer-zone/cstmzone-cstmpayatagent/cstmzone-cstmpayatagent.component";
import { Error500PagesComponent } from "&app/@shares/components/error500-pages/error500-pages.component";
import { Error400PagesComponent } from "&app/@shares/components/error400-pages/error400-pages.component";

const routes: Routes = [
  {
    path: "",
    component: AgentModulesComponent,
    canActivate: [AuthorizeGuardGuard],
    children: [
      { path: "", redirectTo: "/Leads", pathMatch: "full" },
      {
        path: "Admin",
        loadChildren: () =>
          import("./agent-admin/agent-admin.module").then(
            (m) => m.AgentAdminModule,
          ),
      },
      {
        path: "Dashboardxxxx",
        loadChildren: () =>
          import("./agent-dashboard/agent-dashboard.module").then(
            (m) => m.AgentDashboardModule,
          ),
      },
      {
        path: "CustomerZone",
        loadChildren: () =>
          import("./customer-zone/customer-zone.module").then(
            (m) => m.CustomerZoneModule,
          ),
      },
      {
        path: "AgentCorner",
        loadChildren: () =>
          import("./agent-corner/agent-corner.module").then(
            (m) => m.AgentCornerModule,
          ),
      },
      {
        path: "Claims",
        loadChildren: () =>
          import("./claims/claims.module").then((m) => m.ClaimsModule),
      },
      {
        path: "Quotes",
        loadChildren: () =>
          import("./qoutes/qoutes.module").then((m) => m.QoutesModule),
      },
      {
        path: "Leads",
        loadChildren: () =>
          import("./leads/leads.module").then((m) => m.LeadsModule),
      },
      {
        path: "Policies",
        loadChildren: () =>
          import("./policies/policies.module").then((m) => m.PoliciesModule),
      },
      {
        path: "PunctualPayment",
        loadChildren: () =>
          import("./punctual-payment/punctual-payment.module").then(
            (m) => m.PunctualPaymentModule,
          ),
      },
      //Products
      {
        path: "Products",
        loadChildren: () =>
          import("../agent-modules/products/products.module").then(
            (m) => m.ProductsModule,
          ),
      },
      {
        path: "Payment/PayAtAgent",
        component: CstmzoneCstmpayatagentComponent,
        canActivate: [PaymenttabGuard],
      },

      //FAQ
      {
        path: "FAQ",
        component: FaqNameListComponent,
      },
      {
        path: "FAQDetails",
        component: FaqComponent,
      },
      //Leads

      {
        path: "Error500Pages",
        component: Error500PagesComponent,
      },
      {
        path: "Error400Pages",
        component: Error400PagesComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AgentModulesRoutingModule {}
