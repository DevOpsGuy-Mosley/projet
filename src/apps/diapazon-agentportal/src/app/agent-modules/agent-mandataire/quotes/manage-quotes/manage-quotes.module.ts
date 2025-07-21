import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { CommonModule, CurrencyPipe, DecimalPipe } from "@angular/common";

import { ManageQuotesRoutingModule } from "./manage-quotes-routing.module";
import { ManageQuotesComponent } from "./manage-quotes.component";
import { TranslationService } from "&app/@core/utils";
import { HttpLoaderFactory } from "&app/app.module";
import { CustomMaterialModule } from "&app/@shares/modules/custom-material-ui.module";
import { HttpClientModule, HttpClient } from "@angular/common/http";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { TableModule } from "primeng/table";
import { QuoteMngquoteBuyAgentinfoComponent } from "./quote-mngquote-buy-agentinfo/quote-mngquote-buy-agentinfo.component";
import { QuoteMngquoteBuyApaAgentinfoComponent } from "./quote-mngquote-buy-apa-agentinfo/quote-mngquote-buy-apa-agentinfo.component";
import { QuoteMngquoteBuyApaBenfdtlsComponent } from "./quote-mngquote-buy-apa-benfdtls/quote-mngquote-buy-apa-benfdtls.component";
import { QuoteMngquoteBuyApaContdtlsComponent } from "./quote-mngquote-buy-apa-contdtls/quote-mngquote-buy-apa-contdtls.component";
import { QuoteMngquoteBuyApaPrsnlinfoComponent } from "./quote-mngquote-buy-apa-prsnlinfo/quote-mngquote-buy-apa-prsnlinfo.component";
import { QuoteMngquoteBuyApaSummaryComponent } from "./quote-mngquote-buy-apa-summary/quote-mngquote-buy-apa-summary.component";
import { QuoteMngquoteBuyApaTermsComponent } from "./quote-mngquote-buy-apa-terms/quote-mngquote-buy-apa-terms.component";
import { QuoteMngquoteBuyAutoAgentinfoComponent } from "./quote-mngquote-buy-auto-agentinfo/quote-mngquote-buy-auto-agentinfo.component";
import { QuoteMngquoteBuyAutoCorrectinfoComponent } from "./quote-mngquote-buy-auto-correctinfo/quote-mngquote-buy-auto-correctinfo.component";
import { QuoteMngquoteBuyAutoDeclarationComponent } from "./quote-mngquote-buy-auto-declaration/quote-mngquote-buy-auto-declaration.component";
import { QuoteMngquoteBuyAutoDrvrinfoComponent } from "./quote-mngquote-buy-auto-drvrinfo/quote-mngquote-buy-auto-drvrinfo.component";
import { QuoteMngquoteBuyAutoOwnerinfoComponent } from "./quote-mngquote-buy-auto-ownerinfo/quote-mngquote-buy-auto-ownerinfo.component";
import { QuoteMngquoteBuyAutoPaysummaryComponent } from "./quote-mngquote-buy-auto-paysummary/quote-mngquote-buy-auto-paysummary.component";
import { QuoteMngquoteBuyAutoSummaryComponent } from "./quote-mngquote-buy-auto-summary/quote-mngquote-buy-auto-summary.component";
import { QuoteMngquoteBuyAutoTermsComponent } from "./quote-mngquote-buy-auto-terms/quote-mngquote-buy-auto-terms.component";
import { QuoteMngquoteBuyAutoVhclinfoComponent } from "./quote-mngquote-buy-auto-vhclinfo/quote-mngquote-buy-auto-vhclinfo.component";
import { QuoteMngquoteBuyBenfdtlsAddpopupComponent } from "./quote-mngquote-buy-benfdtls-addpopup/quote-mngquote-buy-benfdtls-addpopup.component";
import { QuoteMngquoteBuyBenfdtlsEditpopupComponent } from "./quote-mngquote-buy-benfdtls-editpopup/quote-mngquote-buy-benfdtls-editpopup.component";
import { QuoteMngquoteBuyBenfdtlsComponent } from "./quote-mngquote-buy-benfdtls/quote-mngquote-buy-benfdtls.component";
import { QuoteMngquoteBuyContinfoComponent } from "./quote-mngquote-buy-continfo/quote-mngquote-buy-continfo.component";
import { QuoteMngquoteBuyEtudesTermsComponent } from "./quote-mngquote-buy-etudes-terms/quote-mngquote-buy-etudes-terms.component";
import { QuoteMngquoteBuyMedicdtlsComponent } from "./quote-mngquote-buy-medicdtls/quote-mngquote-buy-medicdtls.component";
import { QuoteMngquoteBuyPayComponent } from "./quote-mngquote-buy-pay/quote-mngquote-buy-pay.component";
import { QuoteMngquoteBuyPaysummaryLifeComponent } from "./quote-mngquote-buy-paysummary-life/quote-mngquote-buy-paysummary-life.component";
import { QuoteMngquoteBuyPaysummaryComponent } from "./quote-mngquote-buy-paysummary/quote-mngquote-buy-paysummary.component";
import { QuoteMngquoteBuyProtectaContinfoComponent } from "./quote-mngquote-buy-protecta-continfo/quote-mngquote-buy-protecta-continfo.component";
import { QuoteMngquoteBuyProtectaMedicdtlsComponent } from "./quote-mngquote-buy-protecta-medicdtls/quote-mngquote-buy-protecta-medicdtls.component";
import { QuoteMngquoteBuyProtectaPaysumaryComponent } from "./quote-mngquote-buy-protecta-paysumary/quote-mngquote-buy-protecta-paysumary.component";
import { QuoteMngquoteBuyProtectaSummaryComponent } from "./quote-mngquote-buy-protecta-summary/quote-mngquote-buy-protecta-summary.component";
import { QuoteMngquoteBuyProtectaTermsComponent } from "./quote-mngquote-buy-protecta-terms/quote-mngquote-buy-protecta-terms.component";
import { QuoteMngquoteBuyPrsnlinfoComponent } from "./quote-mngquote-buy-prsnlinfo/quote-mngquote-buy-prsnlinfo.component";
import { QuoteMngquoteBuyRetraiteTermsComponent } from "./quote-mngquote-buy-retraite-terms/quote-mngquote-buy-retraite-terms.component";
import { QuoteMngquoteBuySolidasTermsComponent } from "./quote-mngquote-buy-solidas-terms/quote-mngquote-buy-solidas-terms.component";
import { QuoteMngquoteBuySuccessmsgComponent } from "./quote-mngquote-buy-successmsg/quote-mngquote-buy-successmsg.component";
import { QuoteMngquoteBuySummaryOthrsComponent } from "./quote-mngquote-buy-summary-othrs/quote-mngquote-buy-summary-othrs.component";
import { QuoteMngquoteBuySummaryComponent } from "./quote-mngquote-buy-summary/quote-mngquote-buy-summary.component";
import { QuoteMngquoteBuystprApaComponent } from "./quote-mngquote-buystpr-apa/quote-mngquote-buystpr-apa.component";
import { QuoteMngquoteBuystprAutoComponent } from "./quote-mngquote-buystpr-auto/quote-mngquote-buystpr-auto.component";
import { QuoteMngquoteBuystprEtudesComponent } from "./quote-mngquote-buystpr-etudes/quote-mngquote-buystpr-etudes.component";
import { QuoteMngquoteBuystprOthrsComponent } from "./quote-mngquote-buystpr-othrs/quote-mngquote-buystpr-othrs.component";
import { QuoteMngquoteBuystprProtectaComponent } from "./quote-mngquote-buystpr-protecta/quote-mngquote-buystpr-protecta.component";
import { QuoteMngquoteBuystprComponent } from "./quote-mngquote-buystpr/quote-mngquote-buystpr.component";
import { QuoteMngquoteLifeconcludepopupComponent } from "./quote-mngquote-lifeconcludepopup/quote-mngquote-lifeconcludepopup.component";
import { QuoteMngquoteShareComponent } from "./quote-mngquote-share/quote-mngquote-share.component";
import { QuoteMngquoteViewApaComponent } from "./quote-mngquote-view-apa/quote-mngquote-view-apa.component";
import { QuoteMngquoteViewAutoComponent } from "./quote-mngquote-view-auto/quote-mngquote-view-auto.component";
import { QuoteMngquoteViewEtudesComponent } from "./quote-mngquote-view-etudes/quote-mngquote-view-etudes.component";
import { QuoteMngquoteViewMotorComponent } from "./quote-mngquote-view-motor/quote-mngquote-view-motor.component";
import { QuoteMngquoteViewProtectaComponent } from "./quote-mngquote-view-protecta/quote-mngquote-view-protecta.component";
import { QuoteMngquoteViewRetraiteComponent } from "./quote-mngquote-view-retraite/quote-mngquote-view-retraite.component";
import { QuoteMngquoteComponent } from "./quote-mngquote/quote-mngquote.component";
import { QuoteMngquoteViewSolidasComponent } from "./quote-mngquote-view-solidas/quote-mngquote-view-solidas.component";
import { ThousandsSeparatorModule } from "&app/@core/directives";
import { PaymentContext } from "&app/@core/utils/payment-context";
import { MAT_DATE_LOCALE } from "@angular/material/core";
import { SharedModule } from "&app/@shares/share.module";
import { MatAutocompleteModule } from "@angular/material/autocomplete";
import { MAT_SELECT_CONFIG } from "@angular/material/select";
import { MatChipsModule } from "@angular/material/chips";
import { MatTableModule } from "@angular/material/table";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";
import { QuoteVoyageViewsComponent } from "./subscription-voyage/quote-voyage-views/quote-voyage-views.component";

@NgModule({
  declarations: [
    ManageQuotesComponent,
    QuoteMngquoteComponent,
    QuoteMngquoteShareComponent,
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
    QuoteMngquoteBuyPayComponent,
    QuoteMngquoteBuySummaryOthrsComponent,
    QuoteMngquoteBuySuccessmsgComponent,
    QuoteMngquoteBuyPaysummaryLifeComponent,
    QuoteMngquoteBuyBenfdtlsAddpopupComponent,
    QuoteMngquoteBuyAutoPaysummaryComponent,
    QuoteMngquoteViewMotorComponent,
    QuoteMngquoteBuyBenfdtlsEditpopupComponent,
    QuoteMngquoteBuyApaTermsComponent,
    QuoteMngquoteBuyEtudesTermsComponent,
    QuoteMngquoteBuySolidasTermsComponent,
    QuoteMngquoteBuyRetraiteTermsComponent,
    QuoteMngquoteBuyAutoTermsComponent,
    QuoteMngquoteBuyAutoCorrectinfoComponent,
    QuoteMngquoteBuyAutoDeclarationComponent,
    QuoteMngquoteBuystprProtectaComponent,
    QuoteMngquoteBuyProtectaContinfoComponent,
    QuoteMngquoteBuyProtectaMedicdtlsComponent,
    QuoteMngquoteBuyProtectaSummaryComponent,
    QuoteMngquoteBuyProtectaPaysumaryComponent,
    QuoteMngquoteBuyProtectaTermsComponent,
    QuoteMngquoteBuystprEtudesComponent,
    QuoteMngquoteLifeconcludepopupComponent,
    QuoteVoyageViewsComponent,
  ],
  imports: [
    CommonModule,
    ManageQuotesRoutingModule,
    ThousandsSeparatorModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    CustomMaterialModule,
    TableModule,
    MatChipsModule,
    MatTableModule,
    SharedModule,
    MatAutocompleteModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
  ],

  exports: [QuoteMngquoteBuyAgentinfoComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],

  providers: [
    TranslationService,
    PaymentContext,
    DialogService,
    CurrencyPipe,
    DecimalPipe,
    { provide: MAT_DATE_LOCALE, useValue: "fr" },
    {
      provide: MAT_SELECT_CONFIG,
      useValue: { overlayPanelClass: "custom-overlay-panel" },
    },
  ],
})
export class ManageQuotesModule {}
