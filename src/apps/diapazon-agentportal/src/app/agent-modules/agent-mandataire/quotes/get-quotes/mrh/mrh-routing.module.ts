import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { MrhComponent } from "./mrh.component";

const routes: Routes = [
  {
    path: "",
    component: MrhComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MrhRoutingModule {}
