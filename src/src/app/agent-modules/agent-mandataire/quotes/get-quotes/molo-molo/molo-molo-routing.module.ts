import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { MoloMoloComponent } from "./molo-molo.component";
import { MoloMoloQuoteComponent } from "./molo-molo-quote/molo-molo-quote.component";
// import { PATH_QUOTES } from "&app/@core/utils";

const routes: Routes = [
  {
    path: "",
    component: MoloMoloComponent,
    children: [
      {
        path: "",
        component: MoloMoloQuoteComponent,
        pathMatch: "full",
      },
      {
        path: "SubscriptionMoloMolo/:quoteId",
        loadChildren: () =>
          import(
            "../../manage-quotes/subscription-molo-molo/subscription-molo-molo.module"
          ).then((m) => m.SubscriptionMoloMoloModule),
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MoloMoloRoutingModule {}
