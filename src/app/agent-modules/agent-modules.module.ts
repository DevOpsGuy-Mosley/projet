import { NgModule } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { AgentModulesRoutingModule } from './agent-modules-routing.module';
import { AgentModulesComponent } from './agent-modules.component';

import { AgentDashboardComponent } from './agent-dashboard/agent-dashboard.component';
import { FaqComponent } from './faq/faq.component';
import { NavbarComponent } from './navbar/navbar.component';
import { ChartModule } from 'primeng/chart';

import { DropdownModule } from 'primeng/dropdown';
import { CustomMaterialModule } from '../custom-material-ui/custom-material-ui.module';
import { HeaderbarComponent } from './headerbar/headerbar.component';
import { AgentAdminComponent } from './agent-admin/agent-admin.component';
import { ProductBrochureComponent } from './product-brochure/product-brochure.component';
import { ProductBenefitsComponent } from './product-benefits/product-benefits.component';
import { QuoteGetquoteComponent } from './quote-getquote/quote-getquote.component';
import { QuoteMngquoteComponent } from './quote-mngquote/quote-mngquote.component';
import { PolicyMngpolicyComponent } from './policy-mngpolicy/policy-mngpolicy.component';
import { ClaimMngclaimComponent } from './claim-mngclaim/claim-mngclaim.component';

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
import { QuoteGetquoteEtudesStepperComponent } from './quote-getquote-etudes-stepper/quote-getquote-etudes-stepper.component';
import { QuoteGetquoteEtudesSubscriptionComponent } from './quote-getquote-etudes-subscription/quote-getquote-etudes-subscription.component';
import { QuoteGetquoteEtudesViewquoteComponent } from './quote-getquote-etudes-viewquote/quote-getquote-etudes-viewquote.component';
import { QuoteGetquoteProtectaStepperComponent } from './quote-getquote-protecta-stepper/quote-getquote-protecta-stepper.component';
import { QuoteGetquoteProtectaSubscriptionComponent } from './quote-getquote-protecta-subscription/quote-getquote-protecta-subscription.component';
import { QuoteGetquoteProtectaViewquoteComponent } from './quote-getquote-protecta-viewquote/quote-getquote-protecta-viewquote.component';
import { QuoteMngquoteShareComponent } from './quote-mngquote-share/quote-mngquote-share.component';
import { QuoteGetquoteSolidasStepperComponent } from './quote-getquote-solidas-stepper/quote-getquote-solidas-stepper.component';

import { QuoteGetquoteSolidasSubscriptionComponent } from './quote-getquote-solidas-subscription/quote-getquote-solidas-subscription.component';
import { QuoteGetquoteSolidasViewquoteComponent } from './quote-getquote-solidas-viewquote/quote-getquote-solidas-viewquote.component';
import { QuoteGetquoteRetraiteStepperComponent } from './quote-getquote-retraite-stepper/quote-getquote-retraite-stepper.component';

import { QuoteGetquoteRetraiteSubscriptionComponent } from './quote-getquote-retraite-subscription/quote-getquote-retraite-subscription.component';
import { QuoteGetquoteRetraiteViewquoteComponent } from './quote-getquote-retraite-viewquote/quote-getquote-retraite-viewquote.component';
import { QuoteGetquoteAutoStepperComponent } from './quote-getquote-auto-stepper/quote-getquote-auto-stepper.component';
import { QuoteGetquoteAutoSubscriptionComponent } from './quote-getquote-auto-subscription/quote-getquote-auto-subscription.component';
import { QuoteGetquoteAutoViewquoteComponent } from './quote-getquote-auto-viewquote/quote-getquote-auto-viewquote.component';
import { QuoteGetquoteApaStepperComponent } from './quote-getquote-apa-stepper/quote-getquote-apa-stepper.component';

import { QuoteGetquoteApaSubscriptionComponent } from './quote-getquote-apa-subscription/quote-getquote-apa-subscription.component';
import { QuoteGetquoteApaViewquoteComponent } from './quote-getquote-apa-viewquote/quote-getquote-apa-viewquote.component';

import { AgntcrnrConectreqComponent } from './agntcrnr-conectreq/agntcrnr-conectreq.component';
import { AgntcrnrCstmrmtngsComponent } from './agntcrnr-cstmrmtngs/agntcrnr-cstmrmtngs.component';

import { AgntcrnrPayclctComponent } from './agntcrnr-payclct/agntcrnr-payclct.component';
import { AgntcrnrMngnotifyComponent } from './agntcrnr-mngnotify/agntcrnr-mngnotify.component';
import { PolicyMngpolicyViewstprComponent } from './policy-mngpolicy-viewstpr/policy-mngpolicy-viewstpr.component';
import { PolicyMngpolicyShareComponent } from './policy-mngpolicy-share/policy-mngpolicy-share.component';
import { PolicyMngpolicyViewcontComponent } from './policy-mngpolicy-viewcont/policy-mngpolicy-viewcont.component';
import { PolicyMngpolicyViewgaranComponent } from './policy-mngpolicy-viewgaran/policy-mngpolicy-viewgaran.component';
import { PolicyMngpolicyViewcontModifyComponent } from './policy-mngpolicy-viewcont-modify/policy-mngpolicy-viewcont-modify.component';
import { PolicyMngpolicyViewgaranModifyComponent } from './policy-mngpolicy-viewgaran-modify/policy-mngpolicy-viewgaran-modify.component';
import { PolicyMngpolicyViewvhclComponent } from './policy-mngpolicy-viewvhcl/policy-mngpolicy-viewvhcl.component';
import { PolicyMngpolicyViewdocComponent } from './policy-mngpolicy-viewdoc/policy-mngpolicy-viewdoc.component';
import { PolicyMngpolicyViewvhclModifyComponent } from './policy-mngpolicy-viewvhcl-modify/policy-mngpolicy-viewvhcl-modify.component';
import { ClaimMngclaimViewComponent } from './claim-mngclaim-view/claim-mngclaim-view.component';
import { ClaimMngclaimViewModifyComponent } from './claim-mngclaim-view-modify/claim-mngclaim-view-modify.component';
import { ClaimMngclaimInitComponent } from './claim-mngclaim-init/claim-mngclaim-init.component';
import { PolicyMngpolicyViewstprLifepolicyComponent } from './policy-mngpolicy-viewstpr-lifepolicy/policy-mngpolicy-viewstpr-lifepolicy.component';
import { PolicyMngpolicyViewlifecontComponent } from './policy-mngpolicy-viewlifecont/policy-mngpolicy-viewlifecont.component';
import { PolicyMngpolicyViewlifesubsComponent } from './policy-mngpolicy-viewlifesubs/policy-mngpolicy-viewlifesubs.component';
import { PolicyMngpolicyViewlifeinsComponent } from './policy-mngpolicy-viewlifeins/policy-mngpolicy-viewlifeins.component';
import { PolicyMngpolicyViewlifebenfComponent } from './policy-mngpolicy-viewlifebenf/policy-mngpolicy-viewlifebenf.component';
import { ClaimMngclaimInitactiveStprComponent } from './claim-mngclaim-initactive-stpr/claim-mngclaim-initactive-stpr.component';
import { ClaimMngclaimInitactiveContComponent } from './claim-mngclaim-initactive-cont/claim-mngclaim-initactive-cont.component';
import { ClaimMngclaimInitactivePersonComponent } from './claim-mngclaim-initactive-person/claim-mngclaim-initactive-person.component';
import { ClaimMngclaimInitactiveAccdntComponent } from './claim-mngclaim-initactive-accdnt/claim-mngclaim-initactive-accdnt.component';
import { PolicyMngpolicyViewlifecontMdfyComponent } from './policy-mngpolicy-viewlifecont-mdfy/policy-mngpolicy-viewlifecont-mdfy.component';
import { PolicyMngpolicyViewlifesubMdfyComponent } from './policy-mngpolicy-viewlifesub-mdfy/policy-mngpolicy-viewlifesub-mdfy.component';
import { PolicyMngpolicyViewlifeinsMdfyComponent } from './policy-mngpolicy-viewlifeins-mdfy/policy-mngpolicy-viewlifeins-mdfy.component';
import { ClaimMngclaimInitactiveAccdntAddinjuredComponent } from './claim-mngclaim-initactive-accdnt-addinjured/claim-mngclaim-initactive-accdnt-addinjured.component';
import { ClaimMngclaimInitactiveAccdntAddphotosComponent } from './claim-mngclaim-initactive-accdnt-addphotos/claim-mngclaim-initactive-accdnt-addphotos.component';
import { PolicyMngpolicyViewlifebenfAddpopupComponent } from './policy-mngpolicy-viewlifebenf-addpopup/policy-mngpolicy-viewlifebenf-addpopup.component';
import { QuoteMngquoteBuystprComponent } from './quote-mngquote-buystpr/quote-mngquote-buystpr.component';
import { QuoteMngquoteBuyAgentinfoComponent } from './quote-mngquote-buy-agentinfo/quote-mngquote-buy-agentinfo.component';
import { QuoteMngquoteBuyPrsnlinfoComponent } from './quote-mngquote-buy-prsnlinfo/quote-mngquote-buy-prsnlinfo.component';
import { QuoteMngquoteBuyContinfoComponent } from './quote-mngquote-buy-continfo/quote-mngquote-buy-continfo.component';
import { QuoteMngquoteBuyMedicdtlsComponent } from './quote-mngquote-buy-medicdtls/quote-mngquote-buy-medicdtls.component';
import { QuoteMngquoteBuyBenfdtlsComponent } from './quote-mngquote-buy-benfdtls/quote-mngquote-buy-benfdtls.component';
import { QuoteMngquoteBuySummaryComponent } from './quote-mngquote-buy-summary/quote-mngquote-buy-summary.component';
import { QuoteMngquoteBuyPaysummaryComponent } from './quote-mngquote-buy-paysummary/quote-mngquote-buy-paysummary.component';
import { QuoteMngquoteBuystprOthrsComponent } from './quote-mngquote-buystpr-othrs/quote-mngquote-buystpr-othrs.component';
import { QuoteMngquoteBuystprApaComponent } from './quote-mngquote-buystpr-apa/quote-mngquote-buystpr-apa.component';
import { QuoteMngquoteBuystprAutoComponent } from './quote-mngquote-buystpr-auto/quote-mngquote-buystpr-auto.component';
import { QuoteMngquoteBuyApaAgentinfoComponent } from './quote-mngquote-buy-apa-agentinfo/quote-mngquote-buy-apa-agentinfo.component';
import { QuoteMngquoteBuyApaPrsnlinfoComponent } from './quote-mngquote-buy-apa-prsnlinfo/quote-mngquote-buy-apa-prsnlinfo.component';
import { QuoteMngquoteBuyApaContdtlsComponent } from './quote-mngquote-buy-apa-contdtls/quote-mngquote-buy-apa-contdtls.component';
import { QuoteMngquoteBuyApaBenfdtlsComponent } from './quote-mngquote-buy-apa-benfdtls/quote-mngquote-buy-apa-benfdtls.component';
import { QuoteMngquoteBuyApaSummaryComponent } from './quote-mngquote-buy-apa-summary/quote-mngquote-buy-apa-summary.component';
import { QuoteMngquoteBuyAutoAgentinfoComponent } from './quote-mngquote-buy-auto-agentinfo/quote-mngquote-buy-auto-agentinfo.component';
import { QuoteMngquoteBuyAutoOwnerinfoComponent } from './quote-mngquote-buy-auto-ownerinfo/quote-mngquote-buy-auto-ownerinfo.component';
import { QuoteMngquoteBuyAutoVhclinfoComponent } from './quote-mngquote-buy-auto-vhclinfo/quote-mngquote-buy-auto-vhclinfo.component';
import { QuoteMngquoteBuyAutoDrvrinfoComponent } from './quote-mngquote-buy-auto-drvrinfo/quote-mngquote-buy-auto-drvrinfo.component';
import { QuoteMngquoteBuyAutoSummaryComponent } from './quote-mngquote-buy-auto-summary/quote-mngquote-buy-auto-summary.component';
import { QuoteMngquoteViewEtudesComponent } from './quote-mngquote-view-etudes/quote-mngquote-view-etudes.component';
import { QuoteMngquoteViewSolidasComponent } from './quote-mngquote-view-solidas/quote-mngquote-view-solidas.component';
import { QuoteMngquoteViewRetraiteComponent } from './quote-mngquote-view-retraite/quote-mngquote-view-retraite.component';
import { QuoteMngquoteViewProtectaComponent } from './quote-mngquote-view-protecta/quote-mngquote-view-protecta.component';
import { QuoteMngquoteViewApaComponent } from './quote-mngquote-view-apa/quote-mngquote-view-apa.component';
import { QuoteMngquoteViewAutoComponent } from './quote-mngquote-view-auto/quote-mngquote-view-auto.component';
import { ClaimMngclaimIntApaComponent } from './claim-mngclaim-int-apa/claim-mngclaim-int-apa.component';

import { ClaimMngclaimIntLifeComponent } from './claim-mngclaim-int-life/claim-mngclaim-int-life.component';
import { ClaimMngclaimIntAutostprComponent } from './claim-mngclaim-int-autostpr/claim-mngclaim-int-autostpr.component';
import { ClaimMngclaimIntAutocontComponent } from './claim-mngclaim-int-autocont/claim-mngclaim-int-autocont.component';
import { ClaimMngclaimIntAutopsnlComponent } from './claim-mngclaim-int-autopsnl/claim-mngclaim-int-autopsnl.component';
import { ClaimMngclaimIntAutoacdntComponent } from './claim-mngclaim-int-autoacdnt/claim-mngclaim-int-autoacdnt.component';
import { ClaimMngclaimIntAutoacdntAddinjuredComponent } from './claim-mngclaim-int-autoacdnt-addinjured/claim-mngclaim-int-autoacdnt-addinjured.component';
import { QuoteMngquoteBuyPayComponent } from './quote-mngquote-buy-pay/quote-mngquote-buy-pay.component';
import { QuoteMngquoteBuySummaryOthrsComponent } from './quote-mngquote-buy-summary-othrs/quote-mngquote-buy-summary-othrs.component';
import { QuoteMngquoteBuySuccessmsgComponent } from './quote-mngquote-buy-successmsg/quote-mngquote-buy-successmsg.component';
import { QuoteMngquoteBuyPaysummaryLifeComponent } from './quote-mngquote-buy-paysummary-life/quote-mngquote-buy-paysummary-life.component';
import { FaqNameListComponent } from './faq-name-list/faq-name-list.component';
import { PolicyValidateOtpPopupComponent } from './policy-validate-otp-popup/policy-validate-otp-popup.component';
import { QuoteMngquoteBuyBenfdtlsAddpopupComponent } from './quote-mngquote-buy-benfdtls-addpopup/quote-mngquote-buy-benfdtls-addpopup.component';
import { QuoteMngquoteBuyAutoPaysummaryComponent } from './quote-mngquote-buy-auto-paysummary/quote-mngquote-buy-auto-paysummary.component';
import { QuoteMngquoteViewMotorComponent } from './quote-mngquote-view-motor/quote-mngquote-view-motor.component';

import { PaymenttabGuard } from './Guards/paymenttab.guard';
import { LeadsComponent } from './leads/leads.component';
import { LeadsAddleadComponent } from './leads-addlead/leads-addlead.component';
import { LeadsViewleadComponent } from './leads-viewlead/leads-viewlead.component';
import { LeadsUploadleadComponent } from './leads-uploadlead/leads-uploadlead.component';
import { QuoteMngquoteBuyBenfdtlsEditpopupComponent } from './quote-mngquote-buy-benfdtls-editpopup/quote-mngquote-buy-benfdtls-editpopup.component';
import { QuoteMngquoteBuyApaTermsComponent } from './quote-mngquote-buy-apa-terms/quote-mngquote-buy-apa-terms.component';
import { QuoteMngquoteBuyEtudesTermsComponent } from './quote-mngquote-buy-etudes-terms/quote-mngquote-buy-etudes-terms.component';
import { QuoteMngquoteBuySolidasTermsComponent } from './quote-mngquote-buy-solidas-terms/quote-mngquote-buy-solidas-terms.component';
import { QuoteMngquoteBuyRetraiteTermsComponent } from './quote-mngquote-buy-retraite-terms/quote-mngquote-buy-retraite-terms.component';
import { QuoteMngquoteBuyAutoTermsComponent } from './quote-mngquote-buy-auto-terms/quote-mngquote-buy-auto-terms.component';
import { QuoteMngquoteBuyAutoCorrectinfoComponent } from './quote-mngquote-buy-auto-correctinfo/quote-mngquote-buy-auto-correctinfo.component';
import { QuoteMngquoteBuyAutoDeclarationComponent } from './quote-mngquote-buy-auto-declaration/quote-mngquote-buy-auto-declaration.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { QuoteGetquoteProtectaConcludepopupComponent } from './quote-getquote-protecta-concludepopup/quote-getquote-protecta-concludepopup.component';
import { DlgCommonPaymentComponent } from './dlg-common-payment/dlg-common-payment.component';
import { DlgCommonPaymentStatusComponent } from './dlg-common-payment-status/dlg-common-payment-status.component';
import { DlgCommonPaymentFailerstatusComponent } from './dlg-common-payment-failerstatus/dlg-common-payment-failerstatus.component';
import { LeadsUploadleadSuccesspopupComponent } from './leads-uploadlead-successpopup/leads-uploadlead-successpopup.component';
import { LeadsUploadleadFailurepopupComponent } from './leads-uploadlead-failurepopup/leads-uploadlead-failurepopup.component';
import { LeadsOtpPopupComponent } from './leads-otp-popup/leads-otp-popup.component';
import { LeadsOtpSuccesspopupComponent } from './leads-otp-successpopup/leads-otp-successpopup.component';
import { LeadsOtpFailurepopupComponent } from './leads-otp-failurepopup/leads-otp-failurepopup.component';
import { QuoteGetquoteSuccesspopupComponent } from './quote-getquote-successpopup/quote-getquote-successpopup.component';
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
import { QuoteMngquoteBuystprProtectaComponent } from './quote-mngquote-buystpr-protecta/quote-mngquote-buystpr-protecta.component';
import { QuoteMngquoteBuyProtectaContinfoComponent } from './quote-mngquote-buy-protecta-continfo/quote-mngquote-buy-protecta-continfo.component';
import { QuoteMngquoteBuyProtectaMedicdtlsComponent } from './quote-mngquote-buy-protecta-medicdtls/quote-mngquote-buy-protecta-medicdtls.component';
import { QuoteMngquoteBuyProtectaSummaryComponent } from './quote-mngquote-buy-protecta-summary/quote-mngquote-buy-protecta-summary.component';
import { QuoteMngquoteBuyProtectaPaysumaryComponent } from './quote-mngquote-buy-protecta-paysumary/quote-mngquote-buy-protecta-paysumary.component';
import { QuoteMngquoteBuyProtectaTermsComponent } from './quote-mngquote-buy-protecta-terms/quote-mngquote-buy-protecta-terms.component';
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
import { QuoteMngquoteBuystprEtudesComponent } from './quote-mngquote-buystpr-etudes/quote-mngquote-buystpr-etudes.component';
import { QuoteMngquoteLifeconcludepopupComponent } from './quote-mngquote-lifeconcludepopup/quote-mngquote-lifeconcludepopup.component';
// import { CstmzoneCstmqueriesViewComponent } from './customer-zone/cstmzone-cstmqueries-view/cstmzone-cstmqueries-view.component';
// import { CstmzoneCustomerdtlsViewpopupComponent } from './customer-zone/cstmzone-customerdtls-viewpopup/cstmzone-customerdtls-viewpopup.component';
// import { CstmzoneCstmchngreqComponent } from './customer-zone/cstmzone-cstmchngreq/cstmzone-cstmchngreq.component';
// import { CstmzoneCstmgendocComponent } from './customer-zone/cstmzone-cstmgendoc/cstmzone-cstmgendoc.component';
// import { CstmzoneCstmpayatagentOtpComponent } from './customer-zone/cstmzone-cstmpayatagent-otp/cstmzone-cstmpayatagent-otp.component';
// import { CstmzoneCstmpayatagentSuccessmsgComponent } from './customer-zone/cstmzone-cstmpayatagent-successmsg/cstmzone-cstmpayatagent-successmsg.component';
// import { CstmzoneCstmpayatagentComponent } from './customer-zone/cstmzone-cstmpayatagent/cstmzone-cstmpayatagent.component';
// import { CstmzoneCstmqueriesCrtqueryComponent } from './customer-zone/cstmzone-cstmqueries-crtquery/cstmzone-cstmqueries-crtquery.component';
// import { CstmzoneCstmqueriesVieweditComponent } from './customer-zone/cstmzone-cstmqueries-viewedit/cstmzone-cstmqueries-viewedit.component';
// import { CstmzoneCstmqueriesComponent } from './customer-zone/cstmzone-cstmqueries/cstmzone-cstmqueries.component';
// import { CstmzoneCustomerdtlsAddcustComponent } from './customer-zone/cstmzone-customerdtls-addcust/cstmzone-customerdtls-addcust.component';
// import { CstmzoneCustomerdtlsComponent } from './customer-zone/cstmzone-customerdtls/cstmzone-customerdtls.component';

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
    QuoteGetquoteComponent,
    QuoteMngquoteComponent,
    PolicyMngpolicyComponent,
    ClaimMngclaimComponent,
    // CstmzoneCustomerdtlsComponent,
    // CstmzoneCstmqueriesComponent,
    // CstmzoneCstmchngreqComponent,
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
    QuoteGetquoteEtudesStepperComponent,
    QuoteGetquoteEtudesSubscriptionComponent,
    QuoteGetquoteEtudesViewquoteComponent,
    QuoteGetquoteProtectaStepperComponent,
    QuoteGetquoteProtectaSubscriptionComponent,
    QuoteGetquoteProtectaViewquoteComponent,
    QuoteMngquoteShareComponent,
    QuoteGetquoteSolidasStepperComponent,

    QuoteGetquoteSolidasSubscriptionComponent,
    QuoteGetquoteSolidasViewquoteComponent,
    QuoteGetquoteRetraiteStepperComponent,

    QuoteGetquoteRetraiteSubscriptionComponent,
    QuoteGetquoteRetraiteViewquoteComponent,
    QuoteGetquoteAutoStepperComponent,
    QuoteGetquoteAutoSubscriptionComponent,
    QuoteGetquoteAutoViewquoteComponent,
    QuoteGetquoteApaStepperComponent,

    QuoteGetquoteApaSubscriptionComponent,
    QuoteGetquoteApaViewquoteComponent,
    // CstmzoneCstmqueriesCrtqueryComponent,
    // CstmzoneCstmqueriesVieweditComponent,
    // CstmzoneCstmpayatagentComponent,
    // CstmzoneCstmpayatagentOtpComponent,
    // CstmzoneCstmpayatagentSuccessmsgComponent,
    // CstmzoneCustomerdtlsAddcustComponent,
    AgntcrnrConectreqComponent,
    AgntcrnrCstmrmtngsComponent,
    // CstmzoneCstmgendocComponent,
    AgntcrnrPayclctComponent,
    AgntcrnrMngnotifyComponent,
    PolicyMngpolicyViewstprComponent,
    PolicyMngpolicyShareComponent,
    PolicyMngpolicyViewcontComponent,
    PolicyMngpolicyViewgaranComponent,
    PolicyMngpolicyViewcontModifyComponent,
    PolicyMngpolicyViewgaranModifyComponent,
    PolicyMngpolicyViewvhclComponent,
    PolicyMngpolicyViewdocComponent,
    PolicyMngpolicyViewvhclModifyComponent,
    ClaimMngclaimViewComponent,
    ClaimMngclaimViewModifyComponent,
    ClaimMngclaimInitComponent,
    PolicyMngpolicyViewstprLifepolicyComponent,
    PolicyMngpolicyViewlifecontComponent,
    PolicyMngpolicyViewlifesubsComponent,
    PolicyMngpolicyViewlifeinsComponent,
    PolicyMngpolicyViewlifebenfComponent,
    ClaimMngclaimInitactiveStprComponent,
    ClaimMngclaimInitactiveContComponent,
    ClaimMngclaimInitactivePersonComponent,
    ClaimMngclaimInitactiveAccdntComponent,
    PolicyMngpolicyViewlifecontMdfyComponent,
    PolicyMngpolicyViewlifesubMdfyComponent,
    PolicyMngpolicyViewlifeinsMdfyComponent,
    ClaimMngclaimInitactiveAccdntAddinjuredComponent,
    ClaimMngclaimInitactiveAccdntAddphotosComponent,
    PolicyMngpolicyViewlifebenfAddpopupComponent,
    QuoteMngquoteBuystprComponent,
    QuoteMngquoteBuyAgentinfoComponent,
    QuoteMngquoteBuyPrsnlinfoComponent,
    QuoteMngquoteBuyContinfoComponent,
    QuoteMngquoteBuyMedicdtlsComponent,
    QuoteMngquoteBuyBenfdtlsComponent,
    QuoteMngquoteBuySummaryComponent,
    QuoteMngquoteBuyPaysummaryComponent,
    QuoteMngquoteBuystprOthrsComponent,
    QuoteMngquoteBuystprApaComponent,
    QuoteMngquoteBuystprAutoComponent,
    QuoteMngquoteBuyApaAgentinfoComponent,
    QuoteMngquoteBuyApaPrsnlinfoComponent,
    QuoteMngquoteBuyApaContdtlsComponent,
    QuoteMngquoteBuyApaBenfdtlsComponent,
    QuoteMngquoteBuyApaSummaryComponent,
    QuoteMngquoteBuyAutoAgentinfoComponent,
    QuoteMngquoteBuyAutoOwnerinfoComponent,
    QuoteMngquoteBuyAutoVhclinfoComponent,
    QuoteMngquoteBuyAutoDrvrinfoComponent,
    QuoteMngquoteBuyAutoSummaryComponent,
    QuoteMngquoteViewEtudesComponent,
    QuoteMngquoteViewSolidasComponent,
    QuoteMngquoteViewRetraiteComponent,
    QuoteMngquoteViewProtectaComponent,
    QuoteMngquoteViewApaComponent,
    QuoteMngquoteViewAutoComponent,
    ClaimMngclaimIntApaComponent,
    ClaimMngclaimIntLifeComponent,
    ClaimMngclaimIntAutostprComponent,
    ClaimMngclaimIntAutocontComponent,
    ClaimMngclaimIntAutopsnlComponent,
    ClaimMngclaimIntAutoacdntComponent,
    ClaimMngclaimIntAutoacdntAddinjuredComponent,
    QuoteMngquoteBuyPayComponent,
    QuoteMngquoteBuySummaryOthrsComponent,
    QuoteMngquoteBuySuccessmsgComponent,
    QuoteMngquoteBuyPaysummaryLifeComponent,
    FaqNameListComponent,
    PolicyValidateOtpPopupComponent,
    QuoteMngquoteBuyBenfdtlsAddpopupComponent,
    QuoteMngquoteBuyAutoPaysummaryComponent,
    QuoteMngquoteViewMotorComponent,
    // CstmzoneCstmqueriesViewComponent,
    LeadsComponent,
    LeadsAddleadComponent,
    LeadsViewleadComponent,
    LeadsUploadleadComponent,
    // CstmzoneCustomerdtlsViewpopupComponent,
    QuoteMngquoteBuyBenfdtlsEditpopupComponent,
    QuoteMngquoteBuyApaTermsComponent,
    QuoteMngquoteBuyEtudesTermsComponent,
    QuoteMngquoteBuySolidasTermsComponent,
    QuoteMngquoteBuyRetraiteTermsComponent,
    QuoteMngquoteBuyAutoTermsComponent,
    QuoteMngquoteBuyAutoCorrectinfoComponent,
    QuoteMngquoteBuyAutoDeclarationComponent,
    QuoteGetquoteProtectaConcludepopupComponent,
    DlgCommonPaymentComponent,
    DlgCommonPaymentStatusComponent,
    DlgCommonPaymentFailerstatusComponent,
    LeadsUploadleadSuccesspopupComponent,
    LeadsUploadleadFailurepopupComponent,
    LeadsOtpPopupComponent,
    LeadsOtpSuccesspopupComponent,
    LeadsOtpFailurepopupComponent,
    QuoteGetquoteSuccesspopupComponent,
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
    QuoteMngquoteBuystprProtectaComponent,
    QuoteMngquoteBuyProtectaContinfoComponent,
    QuoteMngquoteBuyProtectaMedicdtlsComponent,
    QuoteMngquoteBuyProtectaSummaryComponent,
    QuoteMngquoteBuyProtectaPaysumaryComponent,
    QuoteMngquoteBuyProtectaTermsComponent,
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
    QuoteMngquoteBuystprEtudesComponent,
    QuoteMngquoteLifeconcludepopupComponent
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
