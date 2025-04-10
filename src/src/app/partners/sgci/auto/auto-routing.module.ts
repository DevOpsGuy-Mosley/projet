import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AutoComponent } from "./auto.component";
import { OfferComponent } from "./offer/offer.component";
import { QuoteComponent } from "./quote/quote.component";

const routes: Routes = [
  {
    path: "",
    component: AutoComponent,
  },

  {
    path: "Offer",
    component: OfferComponent,
  },
  {
    path: "Quote",
    component: QuoteComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AutoRoutingModule {}
