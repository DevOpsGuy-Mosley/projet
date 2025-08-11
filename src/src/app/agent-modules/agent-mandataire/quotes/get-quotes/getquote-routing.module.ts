import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { QuoteGetquoteEtudesStepperComponent } from "./quote-getquote-etudes-stepper/quote-getquote-etudes-stepper.component";
import { QuoteGetquoteRetraiteStepperComponent } from "./quote-getquote-retraite-stepper/quote-getquote-retraite-stepper.component";
import { QuoteGetquoteSolidasStepperComponent } from "./quote-getquote-solidas-stepper/quote-getquote-solidas-stepper.component";
import { GetquoteComponent } from "./getquote.component";
import { QuoteGetquoteComponent } from "./quote-getquote/quote-getquote.component";
import { QuoteGetquoteProtectaStepperComponent } from "./quote-getquote-protecta-stepper/quote-getquote-protecta-stepper.component";
import { QuoteGetquoteApaStepperComponent } from "./quote-getquote-apa-stepper/quote-getquote-apa-stepper.component";
import { QuoteGetquoteAutoStepperComponent } from "./quote-getquote-auto-stepper/quote-getquote-auto-stepper.component";

const routes: Routes = [
  {
    path: "",
    component: GetquoteComponent,
    children: [
      {
        path: "",
        pathMatch: "full",
        component: QuoteGetquoteComponent,
      },
      {
        path: "quote-getquote-etudes",
        component: QuoteGetquoteEtudesStepperComponent,
      },
      {
        path: "quote-getquote-protecta",
        component: QuoteGetquoteProtectaStepperComponent,
      },

      {
        path: "quote-getquote-solidas",
        component: QuoteGetquoteSolidasStepperComponent,
      },
      {
        path: "quote-getquote-retraite",
        component: QuoteGetquoteRetraiteStepperComponent,
      },
      {
        path: "quote-getquote-auto",
        component: QuoteGetquoteAutoStepperComponent,
      },
      {
        path: "quote-getquote-apa",
        component: QuoteGetquoteApaStepperComponent,
      },
      {
        path: "quote-getquote-voyage",
        loadChildren: () =>
          import("./az-voyage/az-voyage.module").then((m) => m.AzVoyageModule),
      },
      {
        path: "quote-getquote-mrh",
        loadChildren: () => import("./mrh/mrh.module").then((m) => m.MrhModule),
      },
      {
        path: "quote-getquote-molo-molo",
        loadChildren: () =>
          import("./molo-molo/molo-molo.module").then((m) => m.MoloMoloModule),
      },
      {
        path: "quote-getquote-pack-obseque",
        loadChildren: () =>
          import("./pack-obseque/pack-obseque.module").then(
            (m) => m.PackObsequeModule,
          ),
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class GetquoteRoutingModule {}
