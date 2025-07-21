import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ChapChapContractsComponent } from "./chap-chap-contracts.component";

const routes: Routes = [
  {
    path: "",
    component: ChapChapContractsComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ChapChapContractsRoutingModule {}
