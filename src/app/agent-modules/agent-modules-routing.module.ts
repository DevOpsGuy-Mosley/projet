import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AgentModulesComponent } from './agent-modules.component';

import { AgentDashboardComponent } from './agent-dashboard/agent-dashboard.component';
import { FaqComponent } from './faq/faq.component';
import { AgentAdminComponent } from './agent-admin/agent-admin.component';
import { ProductBrochureComponent } from './product-brochure/product-brochure.component';
import { ProductBenefitsComponent } from './product-benefits/product-benefits.component';
import { QuoteGetquoteComponent } from './quote-getquote/quote-getquote.component';
import { QuoteMngquoteComponent } from './quote-mngquote/quote-mngquote.component';
import { PolicyMngpolicyComponent } from './policy-mngpolicy/policy-mngpolicy.component';
import { ClaimMngclaimComponent } from './claim-mngclaim/claim-mngclaim.component';

import { ProductBenefitsAzetudesComponent } from './product-benefits-azetudes/product-benefits-azetudes.component';
import { ProductBrochureShareComponent } from './product-brochure-share/product-brochure-share.component';
import { ProductBrochureViewAzetudesComponent } from './product-brochure-view-azetudes/product-brochure-view-azetudes.component';
import { ProductBrochureViewAzsolidasComponent } from './product-brochure-view-azsolidas/product-brochure-view-azsolidas.component';
import { ProductBrochureViewAzretraiteComponent } from './product-brochure-view-azretraite/product-brochure-view-azretraite.component';
import { ProductBrochureViewAzapaComponent } from './product-brochure-view-azapa/product-brochure-view-azapa.component';
import { ProductBrochureViewAzprotectaComponent } from './product-brochure-view-azprotecta/product-brochure-view-azprotecta.component';
import { ProductBrochureViewAzautoComponent } from './product-brochure-view-azauto/product-brochure-view-azauto.component';

import { QuoteGetquoteSolidasStepperComponent } from './quote-getquote-solidas-stepper/quote-getquote-solidas-stepper.component';
import { QuoteGetquoteRetraiteStepperComponent } from './quote-getquote-retraite-stepper/quote-getquote-retraite-stepper.component';
import { QuoteGetquoteAutoStepperComponent } from './quote-getquote-auto-stepper/quote-getquote-auto-stepper.component';
import { QuoteGetquoteEtudesStepperComponent } from './quote-getquote-etudes-stepper/quote-getquote-etudes-stepper.component';
import { QuoteGetquoteProtectaStepperComponent } from './quote-getquote-protecta-stepper/quote-getquote-protecta-stepper.component';
import { QuoteGetquoteApaStepperComponent } from './quote-getquote-apa-stepper/quote-getquote-apa-stepper.component';
import { AgntcrnrConectreqComponent } from './agntcrnr-conectreq/agntcrnr-conectreq.component';
import { AgntcrnrCstmrmtngsComponent } from './agntcrnr-cstmrmtngs/agntcrnr-cstmrmtngs.component';
import { AgntcrnrPayclctComponent } from './agntcrnr-payclct/agntcrnr-payclct.component';
import { AgntcrnrMngnotifyComponent } from './agntcrnr-mngnotify/agntcrnr-mngnotify.component';
import { PolicyMngpolicyViewstprComponent } from './policy-mngpolicy-viewstpr/policy-mngpolicy-viewstpr.component';
import { ClaimMngclaimViewComponent } from './claim-mngclaim-view/claim-mngclaim-view.component';
import { ClaimMngclaimViewModifyComponent } from './claim-mngclaim-view-modify/claim-mngclaim-view-modify.component';
import { ClaimMngclaimInitComponent } from './claim-mngclaim-init/claim-mngclaim-init.component';
import { PolicyMngpolicyViewstprLifepolicyComponent } from './policy-mngpolicy-viewstpr-lifepolicy/policy-mngpolicy-viewstpr-lifepolicy.component';
import { ClaimMngclaimInitactiveStprComponent } from './claim-mngclaim-initactive-stpr/claim-mngclaim-initactive-stpr.component';
import { QuoteMngquoteBuystprComponent } from './quote-mngquote-buystpr/quote-mngquote-buystpr.component';
import { QuoteMngquoteBuyPaysummaryComponent } from './quote-mngquote-buy-paysummary/quote-mngquote-buy-paysummary.component';
import { QuoteMngquoteBuystprOthrsComponent } from './quote-mngquote-buystpr-othrs/quote-mngquote-buystpr-othrs.component';
import { QuoteMngquoteBuystprAutoComponent } from './quote-mngquote-buystpr-auto/quote-mngquote-buystpr-auto.component';
import { QuoteMngquoteBuystprApaComponent } from './quote-mngquote-buystpr-apa/quote-mngquote-buystpr-apa.component';
import { QuoteMngquoteViewEtudesComponent } from './quote-mngquote-view-etudes/quote-mngquote-view-etudes.component';
import { QuoteMngquoteViewSolidasComponent } from './quote-mngquote-view-solidas/quote-mngquote-view-solidas.component';
import { QuoteMngquoteViewRetraiteComponent } from './quote-mngquote-view-retraite/quote-mngquote-view-retraite.component';
import { QuoteMngquoteViewProtectaComponent } from './quote-mngquote-view-protecta/quote-mngquote-view-protecta.component';
import { QuoteMngquoteViewApaComponent } from './quote-mngquote-view-apa/quote-mngquote-view-apa.component';
import { QuoteMngquoteViewAutoComponent } from './quote-mngquote-view-auto/quote-mngquote-view-auto.component';
import { ClaimMngclaimIntApaComponent } from './claim-mngclaim-int-apa/claim-mngclaim-int-apa.component';
import { ClaimMngclaimIntAutostprComponent } from './claim-mngclaim-int-autostpr/claim-mngclaim-int-autostpr.component';
import { ClaimMngclaimIntLifeComponent } from './claim-mngclaim-int-life/claim-mngclaim-int-life.component';
import { FaqNameListComponent } from './faq-name-list/faq-name-list.component';
import { QuoteMngquoteViewMotorComponent } from './quote-mngquote-view-motor/quote-mngquote-view-motor.component';
import { PaymenttabGuard } from './Guards/paymenttab.guard';
import { LeadsComponent } from './leads/leads.component';
import { PolicyMngpolicyViewstprautoComponent } from './policy-mngpolicy-viewstprauto/policy-mngpolicy-viewstprauto.component';
import { QuoteMngquoteBuystprProtectaComponent } from './quote-mngquote-buystpr-protecta/quote-mngquote-buystpr-protecta.component';
import { PolicyMngpolicyViewstprProtectaComponent } from './policy-mngpolicy-viewstpr-protecta/policy-mngpolicy-viewstpr-protecta.component';
import { PunctualpaySearchComponent } from './punctualpay-search/punctualpay-search.component';
import { PunctualpayStepperComponent } from './punctualpay-stepper/punctualpay-stepper.component';
import { QuoteMngquoteBuystprEtudesComponent } from './quote-mngquote-buystpr-etudes/quote-mngquote-buystpr-etudes.component';
import { AuthorizeGuardGuard } from '../@core/guards/authorize-guard.guard';
import { CstmzoneCstmchngreqComponent } from './customer-zone/cstmzone-cstmchngreq/cstmzone-cstmchngreq.component';
import { CstmzoneCstmgendocComponent } from './customer-zone/cstmzone-cstmgendoc/cstmzone-cstmgendoc.component';
import { CstmzoneCstmpayatagentComponent } from './customer-zone/cstmzone-cstmpayatagent/cstmzone-cstmpayatagent.component';
import { CstmzoneCstmqueriesComponent } from './customer-zone/cstmzone-cstmqueries/cstmzone-cstmqueries.component';
import { CstmzoneCustomerdtlsComponent } from './customer-zone/cstmzone-customerdtls/cstmzone-customerdtls.component';

const routes: Routes = [
  {
    path: '',
    component: AgentModulesComponent,
    canActivate: [AuthorizeGuardGuard],
    children: [
      {
        path: 'Admin',
        component: AgentAdminComponent
      },

      {
        path: 'AgentCorner/ConnectionRequest',
        component: AgntcrnrConectreqComponent
      },
      {
        path: 'AgentCorner/PaymentCollection',
        component: AgntcrnrPayclctComponent
      },
      {
        path: 'AgentCorner/ManageNotifications',
        component: AgntcrnrMngnotifyComponent
      },
      {
        path: 'AgentCorner/CustomerMeetings',
        component: AgntcrnrCstmrmtngsComponent
      },

      {
        path: 'Claims/ManageClaims',
        component: ClaimMngclaimComponent
      },
      {
        path: 'Claims',
        children: [
          {
            path: '',
            component: ClaimMngclaimComponent
          },
          {
            path: 'ManageClaimsView',
            component: ClaimMngclaimViewComponent
          },
          {
            path: 'ManageClaimsViewModify',
            component: ClaimMngclaimViewModifyComponent
          }
          // {
          //   path:'ManageClaimsInitiateClaimMature',
          //   component:ClaimMngclaimInitComponent
          // },
          // {
          //   path:'ManageClaimsInitiateClaimActive',
          //   component:ClaimMngclaimInitactiveStprComponent
          // }
        ]
      },

      // {
      //   path: "Policies/ManagePolicies",
      //   component: PolicyMngpolicyComponent,
      // },
      {
        path: 'Policies/ManagePolicies',
        children: [
          {
            path: '',
            component: PolicyMngpolicyComponent
          },
          {
            path: 'ManagePolicyViewLife',
            component: PolicyMngpolicyViewstprLifepolicyComponent
          },
          {
            path: 'ManagePolicyViewAPA',
            component: PolicyMngpolicyViewstprComponent
          },

          {
            path: 'ManagePolicyViewAuto',
            component: PolicyMngpolicyViewstprautoComponent
          },

          {
            path: 'ManagePolicyViewProtecta',
            component: PolicyMngpolicyViewstprProtectaComponent
          },

          {
            path: 'ManagePolicyInitiateClaimApa',
            component: ClaimMngclaimIntApaComponent
          },
          {
            path: 'ManagePolicyInitiateClaimAuto',
            component: ClaimMngclaimIntAutostprComponent
          },
          {
            path: 'ManagePolicyInitiateClaimLife',
            component: ClaimMngclaimIntLifeComponent
          }
        ]
      },

      //Products
      {
        path: 'Products/Brochureware',
        children: [
          {
            path: '',
            component: ProductBrochureComponent
          },

          {
            path: 'product-brochure-view-azetudes',
            component: ProductBrochureViewAzetudesComponent
          },
          {
            path: 'product-brochure-view-azsolidas',
            component: ProductBrochureViewAzsolidasComponent
          },
          {
            path: 'product-brochure-view-azretraite',
            component: ProductBrochureViewAzretraiteComponent
          },
          {
            path: 'product-brochure-view-azapa',
            component: ProductBrochureViewAzapaComponent
          },
          {
            path: 'product-brochure-view-azprotecta',
            component: ProductBrochureViewAzprotectaComponent
          },
          {
            path: 'product-brochure-view-azauto',
            component: ProductBrochureViewAzautoComponent
          }
        ]
      },

      {
        path: 'Products/product-benefits',
        children: [
          {
            path: '',
            component: ProductBenefitsComponent
          },
          {
            path: 'product-benefits-azetudes',
            component: ProductBenefitsAzetudesComponent
          }
        ]
      },

      // {
      //   path: 'Products', redirectTo: "/Products/Brochureware", pathMatch: "full"
      // },
      //CustomerZone
      {
        path: 'CustomerZone/Customer',
        component: CstmzoneCustomerdtlsComponent
      },
      {
        path: 'CustomerZone/Queries',
        component: CstmzoneCstmqueriesComponent
      },
      {
        path: 'CustomerZone/ChangeRequests',
        component: CstmzoneCstmchngreqComponent
      },
      // {
      //   path: "CustomerZone/PayAtAgent",
      //   component: CstmzoneCstmpayatagentComponent,
      //   canActivate:[PaymenttabGuard],
      // },
      {
        path: 'CustomerZone/GenerateDocuments',
        component: CstmzoneCstmgendocComponent
      },

      {
        path: 'Payment/PayAtAgent',
        component: CstmzoneCstmpayatagentComponent,
        canActivate: [PaymenttabGuard]
      },

      // {
      //   path: 'CustomerZone', redirectTo: "/CustomerZone/Customer", pathMatch: "full"
      // },
      //Quote
      {
        path: 'Quotes/GetQuote',

        children: [
          {
            path: '',
            component: QuoteGetquoteComponent
          },
          {
            path: 'quote-getquote-etudes',
            component: QuoteGetquoteEtudesStepperComponent
          },
          {
            path: 'quote-getquote-protecta',
            component: QuoteGetquoteProtectaStepperComponent
          },

          {
            path: 'quote-getquote-solidas',
            component: QuoteGetquoteSolidasStepperComponent
          },
          {
            path: 'quote-getquote-retraite',
            component: QuoteGetquoteRetraiteStepperComponent
          },
          {
            path: 'quote-getquote-auto',
            component: QuoteGetquoteAutoStepperComponent
          },

          {
            path: 'quote-getquote-apa',
            component: QuoteGetquoteApaStepperComponent
          }
        ]
      },
      {
        path: 'Quotes/ManageQuotes',

        children: [
          {
            path: '',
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
      // {
      //   path: 'Quotes', redirectTo: "/Quotes/GetQuote", pathMatch: "full"
      // },

      //Punctual Payment
      {
        path: 'PunctualPayment/PayforThirdParty',

        children: [
          {
            path: '',
            component: PunctualpaySearchComponent
          },
          {
            path: 'PayforThirdPartyStepper',
            component: PunctualpayStepperComponent
          }
        ]
      },

      //FAQ
      {
        path: 'FAQ',
        component: FaqNameListComponent
      },
      {
        path: 'FAQDetails',
        component: FaqComponent
      },
      //Dashboard
      {
        path: 'Dashboard',
        component: AgentDashboardComponent
      },
      { path: '', redirectTo: '/Dashboard', pathMatch: 'full' },

      //Leads
      {
        path: 'Leads',
        component: LeadsComponent
      },
      { path: '', redirectTo: '/Leads', pathMatch: 'full' }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AgentModulesRoutingModule {}
