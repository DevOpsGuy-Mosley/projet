import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { QuoteMngquoteBuyPaysummaryComponent } from './quote-mngquote-buy-paysummary/quote-mngquote-buy-paysummary.component';
import { QuoteMngquoteBuystprApaComponent } from './quote-mngquote-buystpr-apa/quote-mngquote-buystpr-apa.component';
import { QuoteMngquoteBuystprAutoComponent } from './quote-mngquote-buystpr-auto/quote-mngquote-buystpr-auto.component';
import { QuoteMngquoteBuystprEtudesComponent } from './quote-mngquote-buystpr-etudes/quote-mngquote-buystpr-etudes.component';
import { QuoteMngquoteBuystprOthrsComponent } from './quote-mngquote-buystpr-othrs/quote-mngquote-buystpr-othrs.component';
import { QuoteMngquoteBuystprProtectaComponent } from './quote-mngquote-buystpr-protecta/quote-mngquote-buystpr-protecta.component';
import { QuoteMngquoteBuystprComponent } from './quote-mngquote-buystpr/quote-mngquote-buystpr.component';
import { QuoteMngquoteViewApaComponent } from './quote-mngquote-view-apa/quote-mngquote-view-apa.component';
import { QuoteMngquoteViewAutoComponent } from './quote-mngquote-view-auto/quote-mngquote-view-auto.component';
import { QuoteMngquoteViewEtudesComponent } from './quote-mngquote-view-etudes/quote-mngquote-view-etudes.component';
import { QuoteMngquoteViewMotorComponent } from './quote-mngquote-view-motor/quote-mngquote-view-motor.component';
import { QuoteMngquoteViewProtectaComponent } from './quote-mngquote-view-protecta/quote-mngquote-view-protecta.component';
import { QuoteMngquoteViewRetraiteComponent } from './quote-mngquote-view-retraite/quote-mngquote-view-retraite.component';
import { QuoteMngquoteViewSolidasComponent } from './quote-mngquote-view-solidas/quote-mngquote-view-solidas.component';
import { QuoteMngquoteComponent } from './quote-mngquote/quote-mngquote.component';
import { QoutesComponent } from './qoutes.component';


const routes: Routes = [
  {
    path: '',
    component: QoutesComponent,

    children: [
      {
        path: '', redirectTo: "GetQuote", pathMatch: "full"
      },
      { path: 'GetQuote', loadChildren: () => import('./getquote/getquote.module').then(m => m.GetquoteModule) },
      // {
      //   path: 'GetQuote',
      //   component: QuoteGetquoteComponent,
      //   children:[
      //     {
      //       path: 'quote-getquote-etudes',
      //       component: QuoteGetquoteEtudesStepperComponent
      //     },
      //     {
      //       path: 'quote-getquote-protecta',
      //       component: QuoteGetquoteProtectaStepperComponent
      //     },
    
      //     {
      //       path: 'quote-getquote-solidas',
      //       component: QuoteGetquoteSolidasStepperComponent
      //     },
      //     {
      //       path: 'quote-getquote-retraite',
      //       component: QuoteGetquoteRetraiteStepperComponent
      //     },
      //     {
      //       path: 'quote-getquote-auto',
      //       component: QuoteGetquoteAutoStepperComponent
      //     },
    
      //     {
      //       path: 'quote-getquote-apa',
      //       component: QuoteGetquoteApaStepperComponent
      //     },
      //   ]
      // },
     
      {
        path: 'ManageQuotes',
        component: QuoteMngquoteComponent
      },
      {
        path: 'ViewEtudes',
        component: QuoteMngquoteViewEtudesComponent
      },
      {
        path: 'ViewSolidas',
        component: QuoteMngquoteViewSolidasComponent
      },
      {
        path: 'ViewRetraite',
        component: QuoteMngquoteViewRetraiteComponent
      },
      {
        path: 'ViewProtecta',
        component: QuoteMngquoteViewProtectaComponent
      },
      {
        path: 'ViewApa',
        component: QuoteMngquoteViewApaComponent
      },
      {
        path: 'ViewAuto',
        component: QuoteMngquoteViewAutoComponent
      },
      {
        path: 'ViewMotor',
        component: QuoteMngquoteViewMotorComponent
      },
      {
        path: 'BuyQuotesSolidas',

        children: [
          {
            path: '',
            component: QuoteMngquoteBuystprComponent
          },
          {
            path: 'PaymentSummary',
            component: QuoteMngquoteBuyPaysummaryComponent
          }
        ]
      },
      {
        path: 'BuyQuotesothrs',

        children: [
          {
            path: '',
            component: QuoteMngquoteBuystprOthrsComponent
          },
          {
            path: 'PaymentSummary',
            component: QuoteMngquoteBuyPaysummaryComponent
          }
        ]
      },
      {
        path: 'BuyQuotesEtudes',

        children: [
          {
            path: '',
            component: QuoteMngquoteBuystprEtudesComponent
          },
          {
            path: 'PaymentSummary',
            component: QuoteMngquoteBuyPaysummaryComponent
          }
        ]
      },
      {
        path: 'BuyQuoteApa',

        children: [
          {
            path: '',
            component: QuoteMngquoteBuystprApaComponent
          },
          {
            path: 'PaymentSummary',
            component: QuoteMngquoteBuyPaysummaryComponent
          }
        ]
      },
      {
        path: 'BuyQuoteAuto',

        children: [
          {
            path: '',
            component: QuoteMngquoteBuystprAutoComponent
          },
          {
            path: 'PaymentSummary',
            component: QuoteMngquoteBuyPaysummaryComponent
          }
        ]
      },

      {
        path: 'BuyQuoteProtecta',

        children: [
          {
            path: '',
            component: QuoteMngquoteBuystprProtectaComponent
          },
          {
            path: 'PaymentSummary',
            component: QuoteMngquoteBuyPaysummaryComponent
          }
        ]
      }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class QoutesRoutingModule { }
