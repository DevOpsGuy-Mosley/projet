import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { SubscriptionVoyageComponent } from "./subscription-voyage.component";

const routes: Routes = [
  {
    path: "",
    pathMatch: "full",
    component: SubscriptionVoyageComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SubscriptionVoyageRoutingModule {}
