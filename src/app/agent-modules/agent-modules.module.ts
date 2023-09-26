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
import { PolicyMngpolicyComponent } from './policy-mngpolicy/policy-mngpolicy.component';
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

import { PolicyMngpolicyViewstprComponent } from './policy-mngpolicy-viewstpr/policy-mngpolicy-viewstpr.component';
import { PolicyMngpolicyShareComponent } from './policy-mngpolicy-share/policy-mngpolicy-share.component';
import { PolicyMngpolicyViewcontComponent } from './policy-mngpolicy-viewcont/policy-mngpolicy-viewcont.component';
import { PolicyMngpolicyViewgaranComponent } from './policy-mngpolicy-viewgaran/policy-mngpolicy-viewgaran.component';
import { PolicyMngpolicyViewcontModifyComponent } from './policy-mngpolicy-viewcont-modify/policy-mngpolicy-viewcont-modify.component';
import { PolicyMngpolicyViewgaranModifyComponent } from './policy-mngpolicy-viewgaran-modify/policy-mngpolicy-viewgaran-modify.component';
import { PolicyMngpolicyViewvhclComponent } from './policy-mngpolicy-viewvhcl/policy-mngpolicy-viewvhcl.component';
import { PolicyMngpolicyViewdocComponent } from './policy-mngpolicy-viewdoc/policy-mngpolicy-viewdoc.component';
import { PolicyMngpolicyViewvhclModifyComponent } from './policy-mngpolicy-viewvhcl-modify/policy-mngpolicy-viewvhcl-modify.component';

import { PolicyMngpolicyViewstprLifepolicyComponent } from './policy-mngpolicy-viewstpr-lifepolicy/policy-mngpolicy-viewstpr-lifepolicy.component';
import { PolicyMngpolicyViewlifecontComponent } from './policy-mngpolicy-viewlifecont/policy-mngpolicy-viewlifecont.component';
import { PolicyMngpolicyViewlifesubsComponent } from './policy-mngpolicy-viewlifesubs/policy-mngpolicy-viewlifesubs.component';
import { PolicyMngpolicyViewlifeinsComponent } from './policy-mngpolicy-viewlifeins/policy-mngpolicy-viewlifeins.component';
import { PolicyMngpolicyViewlifebenfComponent } from './policy-mngpolicy-viewlifebenf/policy-mngpolicy-viewlifebenf.component';

import { PolicyMngpolicyViewlifecontMdfyComponent } from './policy-mngpolicy-viewlifecont-mdfy/policy-mngpolicy-viewlifecont-mdfy.component';
import { PolicyMngpolicyViewlifesubMdfyComponent } from './policy-mngpolicy-viewlifesub-mdfy/policy-mngpolicy-viewlifesub-mdfy.component';
import { PolicyMngpolicyViewlifeinsMdfyComponent } from './policy-mngpolicy-viewlifeins-mdfy/policy-mngpolicy-viewlifeins-mdfy.component';
import { PolicyMngpolicyViewlifebenfAddpopupComponent } from './policy-mngpolicy-viewlifebenf-addpopup/policy-mngpolicy-viewlifebenf-addpopup.component';
import { FaqNameListComponent } from './faq-name-list/faq-name-list.component';
import { PolicyValidateOtpPopupComponent } from './policy-validate-otp-popup/policy-validate-otp-popup.component';

import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DlgCommonPaymentComponent } from './dlg-common-payment/dlg-common-payment.component';
import { DlgCommonPaymentStatusComponent } from './dlg-common-payment-status/dlg-common-payment-status.component';
import { DlgCommonPaymentFailerstatusComponent } from './dlg-common-payment-failerstatus/dlg-common-payment-failerstatus.component';

import { PolicyMngpolicyViewlifesummaryComponent } from './policy-mngpolicy-viewlifesummary/policy-mngpolicy-viewlifesummary.component';
import { PolicyMngpolicyViewstprautoComponent } from './policy-mngpolicy-viewstprauto/policy-mngpolicy-viewstprauto.component';
import { PolicyMngpolicyViewlifecontMdfyStatusComponent } from './policy-mngpolicy-viewlifecont-mdfy-status/policy-mngpolicy-viewlifecont-mdfy-status.component';
import { PolicyMngpolicyViewlifecontMdfyOthersComponent } from './policy-mngpolicy-viewlifecont-mdfy-others/policy-mngpolicy-viewlifecont-mdfy-others.component';
import { PolicyMngpolicyViewlifesubsMdfyGenderComponent } from './policy-mngpolicy-viewlifesubs-mdfy-gender/policy-mngpolicy-viewlifesubs-mdfy-gender.component';
import { PolicyMngpolicyViewlifesubsMdfyIdcardnatureComponent } from './policy-mngpolicy-viewlifesubs-mdfy-idcardnature/policy-mngpolicy-viewlifesubs-mdfy-idcardnature.component';
import { PolicyMngpolicyViewlifesubsMdfyMatrimonialstatusComponent } from './policy-mngpolicy-viewlifesubs-mdfy-matrimonialstatus/policy-mngpolicy-viewlifesubs-mdfy-matrimonialstatus.component';
import { PolicyMngpolicyViewlifesubsMdfyBankComponent } from './policy-mngpolicy-viewlifesubs-mdfy-bank/policy-mngpolicy-viewlifesubs-mdfy-bank.component';
import { PolicyMngpolicyViewautoContractComponent } from './policy-mngpolicy-viewauto-contract/policy-mngpolicy-viewauto-contract.component';
import { PolicyMngpolicyViewautoSubscriberComponent } from './policy-mngpolicy-viewauto-subscriber/policy-mngpolicy-viewauto-subscriber.component';
import { PolicyMngpolicyViewautoVehicleComponent } from './policy-mngpolicy-viewauto-vehicle/policy-mngpolicy-viewauto-vehicle.component';
import { PolicyMngpolicyViewautoSummaryComponent } from './policy-mngpolicy-viewauto-summary/policy-mngpolicy-viewauto-summary.component';
import { PolicyMngpolicyViewinsComponent } from './policy-mngpolicy-viewins/policy-mngpolicy-viewins.component';
import { PolicyMngpolicyViewbenfComponent } from './policy-mngpolicy-viewbenf/policy-mngpolicy-viewbenf.component';
import { PolicyMngpolicyViewbenfAddpopupComponent } from './policy-mngpolicy-viewbenf-addpopup/policy-mngpolicy-viewbenf-addpopup.component';
import { PolicyMngpolicyViewsummaryComponent } from './policy-mngpolicy-viewsummary/policy-mngpolicy-viewsummary.component';
import { PolicyMngpolicyViewbenfEditpopupComponent } from './policy-mngpolicy-viewbenf-editpopup/policy-mngpolicy-viewbenf-editpopup.component';
import { PolicyMngpolicyViewlifebenfEditpopupComponent } from './policy-mngpolicy-viewlifebenf-editpopup/policy-mngpolicy-viewlifebenf-editpopup.component';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { PolicyMngpolicyViewautoContModifyComponent } from './policy-mngpolicy-viewauto-cont-modify/policy-mngpolicy-viewauto-cont-modify.component';
import { PolicyMngpolicyViewstprProtectaComponent } from './policy-mngpolicy-viewstpr-protecta/policy-mngpolicy-viewstpr-protecta.component';
import { PolicyMngpolicyViewprotectaContComponent } from './policy-mngpolicy-viewprotecta-cont/policy-mngpolicy-viewprotecta-cont.component';
import { PolicyMngpolicyViewprotectaSubsComponent } from './policy-mngpolicy-viewprotecta-subs/policy-mngpolicy-viewprotecta-subs.component';
import { PolicyMngpolicyViewprotectaInsComponent } from './policy-mngpolicy-viewprotecta-ins/policy-mngpolicy-viewprotecta-ins.component';
import { PolicyMngpolicyViewprotectaBenfComponent } from './policy-mngpolicy-viewprotecta-benf/policy-mngpolicy-viewprotecta-benf.component';
import { PolicyMngpolicyViewprotectaSumryComponent } from './policy-mngpolicy-viewprotecta-sumry/policy-mngpolicy-viewprotecta-sumry.component';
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

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http);
}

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
  
    PolicyMngpolicyViewstprComponent,
    PolicyMngpolicyShareComponent,
    PolicyMngpolicyViewcontComponent,
    PolicyMngpolicyViewgaranComponent,
    PolicyMngpolicyViewcontModifyComponent,
    PolicyMngpolicyViewgaranModifyComponent,
    PolicyMngpolicyViewvhclComponent,
    PolicyMngpolicyViewdocComponent,
    PolicyMngpolicyViewvhclModifyComponent,
    PolicyMngpolicyViewstprLifepolicyComponent,
    PolicyMngpolicyViewlifecontComponent,
    PolicyMngpolicyViewlifesubsComponent,
    PolicyMngpolicyViewlifeinsComponent,
    PolicyMngpolicyViewlifebenfComponent,

    PolicyMngpolicyViewlifecontMdfyComponent,
    PolicyMngpolicyViewlifesubMdfyComponent,
    PolicyMngpolicyViewlifeinsMdfyComponent,

    PolicyMngpolicyViewlifebenfAddpopupComponent,
 
    FaqNameListComponent,
    PolicyValidateOtpPopupComponent,
    ClaimMngclaimIntApaComponent,
    ClaimMngclaimIntLifeComponent,
    ClaimMngclaimIntAutostprComponent,
    DlgCommonPaymentComponent,
    DlgCommonPaymentStatusComponent,
    DlgCommonPaymentFailerstatusComponent,
   
    PolicyMngpolicyViewlifesummaryComponent,
    PolicyMngpolicyViewstprautoComponent,
    PolicyMngpolicyViewlifecontMdfyStatusComponent,
    PolicyMngpolicyViewlifecontMdfyOthersComponent,
    PolicyMngpolicyViewlifesubsMdfyGenderComponent,
    PolicyMngpolicyViewlifesubsMdfyIdcardnatureComponent,
    PolicyMngpolicyViewlifesubsMdfyMatrimonialstatusComponent,
    PolicyMngpolicyViewlifesubsMdfyBankComponent,
    PolicyMngpolicyViewautoContractComponent,
    PolicyMngpolicyViewautoSubscriberComponent,
    PolicyMngpolicyViewautoVehicleComponent,
    PolicyMngpolicyViewautoSummaryComponent,
    PolicyMngpolicyViewinsComponent,
    PolicyMngpolicyViewbenfComponent,
    PolicyMngpolicyViewbenfAddpopupComponent,
    PolicyMngpolicyViewsummaryComponent,
    PolicyMngpolicyViewbenfEditpopupComponent,
    PolicyMngpolicyViewlifebenfEditpopupComponent,
    PolicyMngpolicyViewautoContModifyComponent,
  
    PolicyMngpolicyViewstprProtectaComponent,
    PolicyMngpolicyViewprotectaContComponent,
    PolicyMngpolicyViewprotectaSubsComponent,
    PolicyMngpolicyViewprotectaInsComponent,
    PolicyMngpolicyViewprotectaBenfComponent,
    PolicyMngpolicyViewprotectaSumryComponent,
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
