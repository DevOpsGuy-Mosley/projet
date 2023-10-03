import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AgentModulesComponent } from './agent-modules.component';
import { FaqComponent } from './faq/faq.component';
import { ProductBrochureComponent } from './product-brochure/product-brochure.component';
import { ProductBenefitsComponent } from './product-benefits/product-benefits.component';

import { ProductBenefitsAzetudesComponent } from './product-benefits-azetudes/product-benefits-azetudes.component';
import { ProductBrochureViewAzetudesComponent } from './product-brochure-view-azetudes/product-brochure-view-azetudes.component';
import { ProductBrochureViewAzsolidasComponent } from './product-brochure-view-azsolidas/product-brochure-view-azsolidas.component';
import { ProductBrochureViewAzretraiteComponent } from './product-brochure-view-azretraite/product-brochure-view-azretraite.component';
import { ProductBrochureViewAzapaComponent } from './product-brochure-view-azapa/product-brochure-view-azapa.component';
import { ProductBrochureViewAzprotectaComponent } from './product-brochure-view-azprotecta/product-brochure-view-azprotecta.component';
import { ProductBrochureViewAzautoComponent } from './product-brochure-view-azauto/product-brochure-view-azauto.component';
import { FaqNameListComponent } from './faq-name-list/faq-name-list.component';
import { PaymenttabGuard } from './Guards/paymenttab.guard';
import { AuthorizeGuardGuard } from '../@core/guards/authorize-guard.guard';
import { CstmzoneCstmpayatagentComponent } from './customer-zone/cstmzone-cstmpayatagent/cstmzone-cstmpayatagent.component';

const routes: Routes = [
  {
    path: '',
    component: AgentModulesComponent,
    canActivate: [AuthorizeGuardGuard],
    children: [
      { path: '', redirectTo: '/Dashboard', pathMatch: 'full' },
      {
        path: 'Admin',
        loadChildren: () =>
          import('./agent-admin/agent-admin.module').then(
            (m) => m.AgentAdminModule
          ),
      },
      {
        path: 'Dashboard',
        loadChildren: () =>
          import('./agent-dashboard/agent-dashboard.module').then(
            (m) => m.AgentDashboardModule
          ),
      },
      {
        path: 'CustomerZone',
        loadChildren: () =>
          import('./customer-zone/customer-zone.module').then(
            (m) => m.CustomerZoneModule
          ),
      },
      {
        path: 'AgentCorner',
        loadChildren: () =>
          import('./agent-corner/agent-corner.module').then(
            (m) => m.AgentCornerModule
          ),
      },
      {
        path: 'Claims',
        loadChildren: () =>
          import('./claims/claims.module').then((m) => m.ClaimsModule),
      },
      {
        path: 'Quotes',
        loadChildren: () =>
          import('./qoutes/qoutes.module').then((m) => m.QoutesModule),
      },
      {
        path: 'Leads',
        loadChildren: () =>
          import('./leads/leads.module').then((m) => m.LeadsModule),
      },
      {
        path: 'Policies',
        loadChildren: () =>
          import('./policies/policies.module').then((m) => m.PoliciesModule),
      },
      {
        path: 'PunctualPayment',
        loadChildren: () =>
          import('./punctual-payment/punctual-payment.module').then((m) => m.PunctualPaymentModule),
      },
      //Products
      {
        path: 'Products',
        children: [
          { path: '', component: ProductBrochureComponent },
          {
            path: 'Brochureware',
            component: ProductBrochureComponent,
          },

          {
            path: 'product-brochure-view-azetudes',
            component: ProductBrochureViewAzetudesComponent,
          },
          {
            path: 'product-brochure-view-azsolidas',
            component: ProductBrochureViewAzsolidasComponent,
          },
          {
            path: 'product-brochure-view-azretraite',
            component: ProductBrochureViewAzretraiteComponent,
          },
          {
            path: 'product-brochure-view-azapa',
            component: ProductBrochureViewAzapaComponent,
          },
          {
            path: 'product-brochure-view-azprotecta',
            component: ProductBrochureViewAzprotectaComponent,
          },
          {
            path: 'product-brochure-view-azauto',
            component: ProductBrochureViewAzautoComponent,
          },
        ],
      },
      {
        path: 'Products',
        children: [
          {
            path: 'product-benefits',
            component: ProductBenefitsComponent,
          },
          {
            path: 'product-benefits-azetudes',
            component: ProductBenefitsAzetudesComponent,
          },
        ],
      },
      {
        path: 'Payment/PayAtAgent',
        component: CstmzoneCstmpayatagentComponent,
        canActivate: [PaymenttabGuard],
      },
      // {
      //   path: 'PunctualPayment',

      //   children: [
      //     {
      //       path: 'PayforThirdParty',
      //       component: PunctualpaySearchComponent,
      //     },
      //     {
      //       path: 'PayforThirdPartyStepper',
      //       component: PunctualpayStepperComponent,
      //     },
      //   ],
      // },

      //FAQ
      {
        path: 'FAQ',
        component: FaqNameListComponent,
      },
      {
        path: 'FAQDetails',
        component: FaqComponent,
      },
      //Leads
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AgentModulesRoutingModule {}
