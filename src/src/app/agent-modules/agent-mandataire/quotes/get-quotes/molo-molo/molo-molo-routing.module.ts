import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { MoloMoloComponent } from "./molo-molo.component";

const routes: Routes = [
  {
    path: "ssss",
    component: MoloMoloComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MoloMoloRoutingModule {}
