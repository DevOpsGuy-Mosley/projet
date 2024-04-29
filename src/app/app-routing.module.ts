import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";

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
