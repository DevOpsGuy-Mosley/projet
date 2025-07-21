import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { SubscriptionMrhComponent } from "./subscription-mrh.component";

const routes: Routes = [
  {
    path: "",
    pathMatch: "full",
    component: SubscriptionMrhComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SubscriptionMrhRoutingModule {}
