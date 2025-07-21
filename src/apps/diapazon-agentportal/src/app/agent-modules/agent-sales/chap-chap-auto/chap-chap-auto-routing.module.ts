import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ChapChapAutoComponent } from "./chap-chap-auto.component";

const routes: Routes = [
  {
    path: "",
    component: ChapChapAutoComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ChapChapAutoRoutingModule {}
