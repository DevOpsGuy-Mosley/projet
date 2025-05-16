import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { CommissionDashbordViewsComponent } from "./commission-dashbord-views.component";

const routes: Routes = [
  {
    path: "",
    component: CommissionDashbordViewsComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CommissionDashbordViewsRoutingModule {}
