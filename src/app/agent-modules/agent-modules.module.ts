import { NgModule } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { AgentModulesRoutingModule } from './agent-modules-routing.module';
import { AgentModulesComponent } from './agent-modules.component';

import { FaqComponent } from './faq/faq.component';
import { NavbarComponent } from './navbar/navbar.component';
import { ChartModule } from 'primeng/chart';

import { DropdownModule } from 'primeng/dropdown';
import { CustomMaterialModule } from '../custom-material-ui/custom-material-ui.module';
import { HeaderbarComponent } from './headerbar/headerbar.component';
import { ProductBrochureComponent } from './product-brochure/product-brochure.component';
import { ProductBenefitsComponent } from './product-benefits/product-benefits.component';
import { PolicyMngpolicyComponent } from './policies/policy-mngpolicy/policy-mngpolicy.component';
import { ClaimMngclaimComponent } from './claims/claim-mngclaim/claim-mngclaim.component';

import { MatExpansionModule } from '@angular/material/expansion';
import { TableModule } from 'primeng/table';

import { ProductBenefitsAzetudesComponent } from './product-benefits-azetudes/product-benefits-azetudes.component';
import { ProductBenefitsAzsolidasComponent } from './product-benefits-azsolidas/product-benefits-azsolidas.component';
import { ProductBenefitsAzretraiteComponent } from './product-benefits-azretraite/product-benefits-azretraite.component';

import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ProductBrochureShareComponent } from './product-brochure-share/product-brochure-share.component';
import { ProductBrochureViewAzetudesComponent } from './product-brochure-view-azetudes/product-brochure-view-azetudes.component';
import { ProductBrochureViewAzsolidasComponent } from './product-brochure-view-azsolidas/product-brochure-view-azsolidas.component';
import { ProductBrochureViewAzretraiteComponent } from './product-brochure-view-azretraite/product-brochure-view-azretraite.component';
import { ProductBrochureViewAzapaComponent } from './product-brochure-view-azapa/product-brochure-view-azapa.component';
import { ProductBrochureViewAzprotectaComponent } from './product-brochure-view-azprotecta/product-brochure-view-azprotecta.component';
import { ProductBrochureViewAzautoComponent } from './product-brochure-view-azauto/product-brochure-view-azauto.component';
import { ProductBrochureViewAzsolidasPopuponeComponent } from './product-brochure-view-azsolidas-popupone/product-brochure-view-azsolidas-popupone.component';
import { ProductBenefitsAzprotectaComponent } from './product-benefits-azprotecta/product-benefits-azprotecta.component';
import { ProductBenefitsAzautoComponent } from './product-benefits-azauto/product-benefits-azauto.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DlgCommonPaymentComponent } from './dlg-common-payment/dlg-common-payment.component';
import { DlgCommonPaymentStatusComponent } from './dlg-common-payment-status/dlg-common-payment-status.component';
import { DlgCommonPaymentFailerstatusComponent } from './dlg-common-payment-failerstatus/dlg-common-payment-failerstatus.component';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { PunctualpaySearchComponent } from './punctualpay-search/punctualpay-search.component';
import { PunctualpayStepperComponent } from './punctualpay-stepper/punctualpay-stepper.component';
import { PunctualpayInfocontractComponent } from './punctualpay-infocontract/punctualpay-infocontract.component';
import { PuntualpayPayinfoComponent } from './puntualpay-payinfo/puntualpay-payinfo.component';
import { PuntualpaySummaryComponent } from './puntualpay-summary/puntualpay-summary.component';
import { PuntualpayPaysummaryComponent } from './puntualpay-paysummary/puntualpay-paysummary.component';
import { PunctalpaySummaryValidationComponent } from './punctalpay-summary-validation/punctalpay-summary-validation.component';
import { AgentCornerComponent } from './agent-corner/agent-corner.component';
import { ClaimMngclaimIntApaComponent } from './claim-mngclaim-int-apa/claim-mngclaim-int-apa.component';
import { ClaimMngclaimIntAutostprComponent } from './claim-mngclaim-int-autostpr/claim-mngclaim-int-autostpr.component';
import { ClaimMngclaimIntLifeComponent } from './claim-mngclaim-int-life/claim-mngclaim-int-life.component';
import { FaqNameListComponent } from './faq-name-list/faq-name-list.component';
import { HttpLoaderFactory } from '&app/@core/utils';


@NgModule({
  declarations: [
    AgentModulesComponent,
    FaqComponent,
    NavbarComponent,
    HeaderbarComponent,
    ProductBrochureComponent,
    ProductBenefitsComponent,
   
    PolicyMngpolicyComponent,
    ClaimMngclaimComponent,
    ProductBenefitsAzetudesComponent,
    ProductBenefitsAzsolidasComponent,
    ProductBenefitsAzretraiteComponent,
    ProductBrochureShareComponent,
    ProductBrochureViewAzetudesComponent,
    ProductBrochureViewAzsolidasComponent,
    ProductBrochureViewAzretraiteComponent,
    ProductBrochureViewAzapaComponent,
    ProductBrochureViewAzprotectaComponent,
    ProductBrochureViewAzautoComponent,
    ProductBrochureViewAzsolidasPopuponeComponent,
    ProductBenefitsAzprotectaComponent,
    ProductBenefitsAzautoComponent,
    FaqNameListComponent,
    ClaimMngclaimIntApaComponent,
    ClaimMngclaimIntLifeComponent,
    ClaimMngclaimIntAutostprComponent,
    DlgCommonPaymentComponent,
    DlgCommonPaymentStatusComponent,
    DlgCommonPaymentFailerstatusComponent,
   
  
    PunctualpaySearchComponent,
    PunctualpayStepperComponent,
    PunctualpayInfocontractComponent,
    PuntualpayPayinfoComponent,
    PuntualpaySummaryComponent,
    PuntualpayPaysummaryComponent,
    PunctalpaySummaryValidationComponent,

    AgentCornerComponent
  ],
  imports: [
    CommonModule,
    CustomMaterialModule,
    AgentModulesRoutingModule,
    DropdownModule,
    MatExpansionModule,
    TableModule,
    MatTableModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    ChartModule,
    MatProgressSpinnerModule,
    BreadcrumbModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    })
  ],
  providers: [CurrencyPipe]
})
export class AgentModulesModule {}
