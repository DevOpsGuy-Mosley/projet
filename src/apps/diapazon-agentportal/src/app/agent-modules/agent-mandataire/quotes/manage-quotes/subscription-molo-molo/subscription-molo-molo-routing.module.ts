import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { SubscriptionMoloMoloComponent } from "./subscription-molo-molo.component";

const routes: Routes = [
  {
    path: "",
    pathMatch: "full",
    component: SubscriptionMoloMoloComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SubscriptionMoloMoloRoutingModule {}
