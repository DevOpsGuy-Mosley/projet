import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { Error500PagesComponent } from "&app/@shares/components/error500-pages/error500-pages.component";
import { Error400PagesComponent } from "&app/@shares/components/error400-pages/error400-pages.component";

const routes: Routes = [
  {
    path: "",
    children: [
      { path: "", redirectTo: "/Auth/Login", pathMatch: "full" },
      {
        path: "Agent",
        loadChildren: () =>
          import("./agent-modules/agent-modules.module").then(
            (m) => m.AgentModulesModule,
          ),
      },
      {
        path: "Auth",
        loadChildren: () =>
          import("./@core/auth/auth.module").then((m) => m.AuthModule),
      },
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
  {
    path: "**",
    redirectTo: "/Error400Pages",
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
