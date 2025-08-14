import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { SubscriptionPackObsequeComponent } from "./subscription-pack-obseque.component";

const routes: Routes = [
  {
    path: "",
    pathMatch: "full",
    component: SubscriptionPackObsequeComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SubscriptionPackObsequeRoutingModule {}
