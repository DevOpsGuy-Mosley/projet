import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { SgciComponent } from "./sgci.component";

const routes: Routes = [
  {
    path: "",
    component: SgciComponent,
    children: [
      { path: "", redirectTo: "/Partners/SGCI/Auto", pathMatch: "full" },
      {
        path: "Auto",
        loadChildren: () =>
          import("./auto/auto.module").then((m) => m.AutoModule),
      },
      {
        path: "Auto/:token",
        loadChildren: () =>
          import("./auto/auto.module").then((m) => m.AutoModule),
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SgciRoutingModule {}
