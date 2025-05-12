import { AdminAuthorizeGuard } from "&app/@core/guards/admin-authorize/admin-authorize.guard";
import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { FaqNameListComponent } from "./faq-name-list/faq-name-list.component";
import { FaqComponent } from "./faq/faq.component";
import { AgentMandataireComponent } from "./agent-mandataire.component";

const routes: Routes = [
  {
    path: "",
    component: AgentMandataireComponent,
    canActivate: [AdminAuthorizeGuard],
    children: [
      { path: "", redirectTo: "/Agent/Admin/Leads", pathMatch: "full" },
      {
        path: "Dashboard",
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
          import("./quotes/qoutes.module").then((m) => m.QoutesModule),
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
          import("./products/products.module").then((m) => m.ProductsModule),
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
      {
        path: "CommissionBashbordViews",
        loadChildren: () =>
          import(
            "./commission-dashbord-views/commission-dashbord-views.module"
          ).then((m) => m.CommissionDashbordViewsModule),
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AgentMandataireRoutingModule {}
