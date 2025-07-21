import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AzVoyageComponent } from "./az-voyage.component";

export const routes: Routes = [
  {
    path: "",
    component: AzVoyageComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AzVoyageRoutingModule {}
