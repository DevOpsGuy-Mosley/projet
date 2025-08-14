import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PackObsequeComponent } from "./pack-obseque.component";
import { PackObsequeStepperFormsComponent } from "./pack-obseque-stepper-forms/pack-obseque-stepper-forms.component";

const routes: Routes = [
  {
    path: "",
    component: PackObsequeComponent,
    children: [
      {
        path: "",
        component: PackObsequeStepperFormsComponent,
        pathMatch: "full",
      },
      {
        path: "SubscriptionPackObseque/:quoteId",
        loadChildren: () =>
          import(
            "../../manage-quotes/subscription-pack-obseque/subscription-pack-obseque.module"
          ).then((m) => m.SubscriptionPackObsequeModule),
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PackObsequeRoutingModule {}
