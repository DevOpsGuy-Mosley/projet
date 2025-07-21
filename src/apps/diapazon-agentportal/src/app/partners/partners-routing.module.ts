import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";

const routes: Routes = [
  { path: "", redirectTo: "/Partners/SGCI", pathMatch: "full" },
  {
    path: "SGCI",
    loadChildren: () => import("./sgci/sgci.module").then((m) => m.SgciModule),
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PartnersRoutingModule {}
