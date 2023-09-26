import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AgentModulesComponent } from './agent-modules.component';
import { FaqComponent } from './faq/faq.component';
import { ProductBrochureComponent } from './product-brochure/product-brochure.component';
import { ProductBenefitsComponent } from './product-benefits/product-benefits.component';
import { PolicyMngpolicyComponent } from './policy-mngpolicy/policy-mngpolicy.component';

import { ProductBenefitsAzetudesComponent } from './product-benefits-azetudes/product-benefits-azetudes.component';
import { ProductBrochureViewAzetudesComponent } from './product-brochure-view-azetudes/product-brochure-view-azetudes.component';
import { ProductBrochureViewAzsolidasComponent } from './product-brochure-view-azsolidas/product-brochure-view-azsolidas.component';
import { ProductBrochureViewAzretraiteComponent } from './product-brochure-view-azretraite/product-brochure-view-azretraite.component';
import { ProductBrochureViewAzapaComponent } from './product-brochure-view-azapa/product-brochure-view-azapa.component';
import { ProductBrochureViewAzprotectaComponent } from './product-brochure-view-azprotecta/product-brochure-view-azprotecta.component';
import { ProductBrochureViewAzautoComponent } from './product-brochure-view-azauto/product-brochure-view-azauto.component';
import { PolicyMngpolicyViewstprComponent } from './policy-mngpolicy-viewstpr/policy-mngpolicy-viewstpr.component';
import { PolicyMngpolicyViewstprLifepolicyComponent } from './policy-mngpolicy-viewstpr-lifepolicy/policy-mngpolicy-viewstpr-lifepolicy.component';

import { FaqNameListComponent } from './faq-name-list/faq-name-list.component';
import { PaymenttabGuard } from './Guards/paymenttab.guard';
import { LeadsComponent } from './leads/leads.component';
import { PolicyMngpolicyViewstprautoComponent } from './policy-mngpolicy-viewstprauto/policy-mngpolicy-viewstprauto.component';
import { PolicyMngpolicyViewstprProtectaComponent } from './policy-mngpolicy-viewstpr-protecta/policy-mngpolicy-viewstpr-protecta.component';
import { PunctualpaySearchComponent } from './punctualpay-search/punctualpay-search.component';
import { PunctualpayStepperComponent } from './punctualpay-stepper/punctualpay-stepper.component';
import { AuthorizeGuardGuard } from '../@core/guards/authorize-guard.guard';
import { CstmzoneCstmpayatagentComponent } from './customer-zone/cstmzone-cstmpayatagent/cstmzone-cstmpayatagent.component';
import { ClaimMngclaimIntApaComponent } from './claim-mngclaim-int-apa/claim-mngclaim-int-apa.component';
import { ClaimMngclaimIntAutostprComponent } from './claim-mngclaim-int-autostpr/claim-mngclaim-int-autostpr.component';
import { ClaimMngclaimIntLifeComponent } from './claim-mngclaim-int-life/claim-mngclaim-int-life.component';

const routes: Routes = [
  {
    path: '',
    component: AgentModulesComponent,
    canActivate: [AuthorizeGuardGuard],
    children: [
      { path: '', redirectTo: '/Dashboard', pathMatch: 'full' },
      { path: 'Admin', loadChildren: () => import('./agent-admin/agent-admin.module').then(m => m.AgentAdminModule) },
      { path: 'Dashboard', loadChildren: () => import('./agent-dashboard/agent-dashboard.module').then(m => m.AgentDashboardModule) },
      { path: 'CustomerZone', loadChildren: () => import('./customer-zone/customer-zone.module').then(m => m.CustomerZoneModule) },
      { path: 'AgentCorner', loadChildren: () => import('./agent-corner/agent-corner.module').then(m => m.AgentCornerModule) },
      { path: 'Claims', loadChildren: () => import('./claims/claims.module').then(m => m.ClaimsModule) },
      { path: 'Quotes', loadChildren: () => import('./qoutes/qoutes.module').then(m => m.QoutesModule) },
      {
        path: 'Leads',
        loadChildren: () => import('./leads/leads.module').then(m => m.LeadsModule) 
      },
      {
        path: 'Policies',
        children: [
          {
            path: 'ManagePolicies',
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
        path: 'Products',
        children: [
          { path: '',  component: ProductBrochureComponent },
          {
            path: 'Brochureware',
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
        path: 'Products',
        children: [

          {
            path: 'product-benefits',
            component: ProductBenefitsComponent
          },
          {
            path: 'product-benefits-azetudes',
            component: ProductBenefitsAzetudesComponent
          }
        ]
      },
      {
        path: 'Payment/PayAtAgent',
        component: CstmzoneCstmpayatagentComponent,
        canActivate: [PaymenttabGuard]
      },

      // {
      //   path: 'Quotes', redirectTo: "/Quotes/GetQuote", pathMatch: "full"
      // },

      //Punctual Payment
      {
        path: 'PunctualPayment',

        children: [
          {
            path: 'PayforThirdParty',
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
      //Leads
     
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AgentModulesRoutingModule {}
