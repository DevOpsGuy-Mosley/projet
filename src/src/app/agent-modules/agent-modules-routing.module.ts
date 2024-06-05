import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AgentModulesComponent } from "./agent-modules.component";
import { FaqComponent } from "./faq/faq.component";

import { FaqNameListComponent } from "./faq-name-list/faq-name-list.component";
import { CstmzoneCstmpayatagentComponent } from "./customer-zone/cstmzone-cstmpayatagent/cstmzone-cstmpayatagent.component";
import { Error500PagesComponent } from "&app/@shares/components";
import { AgentAuthorizeGuard } from "&app/@core/guards/agent-authorize/agent-authorize.guard";
import { ChapChapAuthorizeGuard } from "&app/@core/guards/chap-chap-authorize/chap-chap-authorize.guard";

const routes: Routes = [
  {
    path: "",
    component: AgentModulesComponent,
    canActivate: [AgentAuthorizeGuard],
    children: [
      { path: "", redirectTo: "/Auth/Login", pathMatch: "full" },
      {
        path: "Admin",
        loadChildren: () =>
          import("./agent-admin/agent-admin.module").then(
            (m) => m.AgentAdminModule,
          ),
      },
      {
        path: "Payment/PayAtAgent",
        component: CstmzoneCstmpayatagentComponent,
        canActivate: [ChapChapAuthorizeGuard],
      },

      //FAQ
      {
        path: "FAQ",
        component: FaqNameListComponent,
      },
      {
        path: "Error500Pages",
        component: Error500PagesComponent,
      },
      {
        path: "FAQDetails",
        component: FaqComponent,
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
