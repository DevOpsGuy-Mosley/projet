import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";

const routes: Routes = [
  { path: "", redirectTo: "/Auth", pathMatch: "full" },
  {
    path: "",
    loadChildren: () =>
      import("./agent-modules/agent-modules.module").then(
        (m) => m.AgentModulesModule,
      ),
  },
  {
    path: "Auth",
    loadChildren: () => import("./auth/auth.module").then((m) => m.AuthModule),
  },
  { path: "**", redirectTo: "", pathMatch: "full" },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
