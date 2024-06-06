import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AgentAdminComponent } from "./agent-admin.component";
import { AdminAuthorizeGuard } from "&app/@core/guards/admin-authorize/admin-authorize.guard";
import { FaqNameListComponent } from "../faq-name-list/faq-name-list.component";
import { FaqComponent } from "../faq/faq.component";

const routes: Routes = [
  {
    path: "",
    component: AgentAdminComponent,
    canActivate: [AdminAuthorizeGuard],
    children: [
      { path: "", redirectTo: "/Agent/Admin/Leads", pathMatch: "full" },
      {
        path: "Dashboard",
        loadChildren: () =>
          import("../agent-dashboard/agent-dashboard.module").then(
            (m) => m.AgentDashboardModule,
          ),
      },
      {
        path: "CustomerZone",
        loadChildren: () =>
          import("../customer-zone/customer-zone.module").then(
            (m) => m.CustomerZoneModule,
          ),
      },
      {
        path: "AgentCorner",
        loadChildren: () =>
          import("../agent-corner/agent-corner.module").then(
            (m) => m.AgentCornerModule,
          ),
      },
      {
        path: "Claims",
        loadChildren: () =>
          import("../claims/claims.module").then((m) => m.ClaimsModule),
      },
      {
        path: "Quotes",
        loadChildren: () =>
          import("../qoutes/qoutes.module").then((m) => m.QoutesModule),
      },
      {
        path: "Leads",
        loadChildren: () =>
          import("../leads/leads.module").then((m) => m.LeadsModule),
      },
      {
        path: "Policies",
        loadChildren: () =>
          import("../policies/policies.module").then((m) => m.PoliciesModule),
      },
      {
        path: "PunctualPayment",
        loadChildren: () =>
          import("../punctual-payment/punctual-payment.module").then(
            (m) => m.PunctualPaymentModule,
          ),
      },
      //Products
      {
        path: "Products",
        loadChildren: () =>
          import("../products/products.module").then((m) => m.ProductsModule),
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
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AgentAdminRoutingModule {}
