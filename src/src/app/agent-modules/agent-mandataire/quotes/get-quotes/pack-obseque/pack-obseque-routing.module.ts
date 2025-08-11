import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PackObsequeComponent } from "./pack-obseque.component";

const routes: Routes = [
  {
    path: "",
    component: PackObsequeComponent,
    // children: [
    //   {
    //     path: "",
    //     component: MoloMoloQuoteComponent,
    //     pathMatch: "full",
    //   },

    // ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PackObsequeRoutingModule {}
