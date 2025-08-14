import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { QuoteMngquoteBuyPaysummaryComponent } from "./quote-mngquote-buy-paysummary/quote-mngquote-buy-paysummary.component";
import { QuoteMngquoteBuystprApaComponent } from "./quote-mngquote-buystpr-apa/quote-mngquote-buystpr-apa.component";
import { QuoteMngquoteBuystprAutoComponent } from "./quote-mngquote-buystpr-auto/quote-mngquote-buystpr-auto.component";
import { QuoteMngquoteBuystprEtudesComponent } from "./quote-mngquote-buystpr-etudes/quote-mngquote-buystpr-etudes.component";
import { QuoteMngquoteBuystprOthrsComponent } from "./quote-mngquote-buystpr-othrs/quote-mngquote-buystpr-othrs.component";
import { QuoteMngquoteBuystprProtectaComponent } from "./quote-mngquote-buystpr-protecta/quote-mngquote-buystpr-protecta.component";
import { QuoteMngquoteBuystprComponent } from "./quote-mngquote-buystpr/quote-mngquote-buystpr.component";
import { QuoteMngquoteViewApaComponent } from "./quote-mngquote-view-apa/quote-mngquote-view-apa.component";
import { QuoteMngquoteViewAutoComponent } from "./quote-mngquote-view-auto/quote-mngquote-view-auto.component";
import { QuoteMngquoteViewEtudesComponent } from "./quote-mngquote-view-etudes/quote-mngquote-view-etudes.component";
import { QuoteMngquoteViewMotorComponent } from "./quote-mngquote-view-motor/quote-mngquote-view-motor.component";
import { QuoteMngquoteViewProtectaComponent } from "./quote-mngquote-view-protecta/quote-mngquote-view-protecta.component";
import { QuoteMngquoteViewRetraiteComponent } from "./quote-mngquote-view-retraite/quote-mngquote-view-retraite.component";
import { QuoteMngquoteViewSolidasComponent } from "./quote-mngquote-view-solidas/quote-mngquote-view-solidas.component";
import { ManageQuotesComponent } from "./manage-quotes.component";
import { QuoteMngquoteComponent } from "./quote-mngquote/quote-mngquote.component";
import { QuoteVoyageViewsComponent } from "./subscription-voyage/quote-voyage-views/quote-voyage-views.component";

const routes: Routes = [
  {
    path: "",
    component: ManageQuotesComponent,
    children: [
      {
        path: "",
        pathMatch: "full",
        component: QuoteMngquoteComponent,
      },
      {
        path: "ViewEtudes",
        component: QuoteMngquoteViewEtudesComponent,
      },
      {
        path: "ViewSolidas",
        component: QuoteMngquoteViewSolidasComponent,
      },
      {
        path: "ViewRetraite",
        component: QuoteMngquoteViewRetraiteComponent,
      },
      {
        path: "ViewProtecta",
        component: QuoteMngquoteViewProtectaComponent,
      },
      {
        path: "ViewApa",
        component: QuoteMngquoteViewApaComponent,
      },
      {
        path: "ViewAuto/:quoteId",
        component: QuoteMngquoteViewAutoComponent,
      },
      {
        path: "ViewMotor/:quoteId",
        component: QuoteMngquoteViewMotorComponent,
      },
      {
        path: "ViewQuoteVoyage/:quoteId",
        component: QuoteVoyageViewsComponent,
      },
      {
        path: "BuyQuotesSolidas/:quoteId",

        children: [
          {
            path: "",
            component: QuoteMngquoteBuystprComponent,
          },
          {
            path: "PaymentSummary",
            component: QuoteMngquoteBuyPaysummaryComponent,
          },
        ],
      },
      {
        path: "BuyQuotesothrs",

        children: [
          {
            path: "",
            component: QuoteMngquoteBuystprOthrsComponent,
          },
          {
            path: "PaymentSummary",
            component: QuoteMngquoteBuyPaysummaryComponent,
          },
        ],
      },
      {
        path: "BuyQuotesRetraite/:quoteId",

        children: [
          {
            path: "",
            component: QuoteMngquoteBuystprOthrsComponent,
          },
          {
            path: "PaymentSummary",
            component: QuoteMngquoteBuyPaysummaryComponent,
          },
        ],
      },
      {
        path: "BuyQuotesEtudes/:quoteId",

        children: [
          {
            path: "",
            component: QuoteMngquoteBuystprEtudesComponent,
          },
          {
            path: "PaymentSummary",
            component: QuoteMngquoteBuyPaysummaryComponent,
          },
        ],
      },
      {
        path: "BuyQuoteApa/:quoteId",

        children: [
          {
            path: "",
            component: QuoteMngquoteBuystprApaComponent,
          },
          {
            path: "PaymentSummary",
            component: QuoteMngquoteBuyPaysummaryComponent,
          },
        ],
      },
      {
        path: "BuyQuoteAuto/:quoteId",
        children: [
          {
            path: "",
            component: QuoteMngquoteBuystprAutoComponent,
          },
          {
            path: "PaymentSummary",
            component: QuoteMngquoteBuyPaysummaryComponent,
          },
        ],
      },

      {
        path: "BuyQuoteProtecta/:quoteId",

        children: [
          {
            path: "",
            component: QuoteMngquoteBuystprProtectaComponent,
          },
          {
            path: "PaymentSummary",
            component: QuoteMngquoteBuyPaysummaryComponent,
          },
        ],
      },
      {
        path: "subscriptionAzVayage/:quoteId",
        loadChildren: () =>
          import("./subscription-voyage/subscription-voyage.module").then(
            (m) => m.SubscriptionVoyageModule,
          ),
      },
      {
        path: "SubscriptionMrh/:quoteId",
        loadChildren: () =>
          import("./subscription-mrh/subscription-mrh.module").then(
            (m) => m.SubscriptionMrhModule,
          ),
      },
      {
        path: "SubscriptionMoloMolo/:quoteId",
        loadChildren: () =>
          import("./subscription-molo-molo/subscription-molo-molo.module").then(
            (m) => m.SubscriptionMoloMoloModule,
          ),
      },
      {
        path: "SubscriptionPackObseque/:quoteId",
        loadChildren: () =>
          import(
            "./subscription-pack-obseque/subscription-pack-obseque.module"
          ).then((m) => m.SubscriptionPackObsequeModule),
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ManageQuotesRoutingModule {}
