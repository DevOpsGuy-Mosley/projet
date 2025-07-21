import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { PoliciesRoutingModule } from "./policies-routing.module";
import { PoliciesComponent } from "./policies.component";
import { HttpLoaderFactory, TranslationService } from "&app/@core/utils";
import { CustomMaterialModule } from "&app/@shares/modules/custom-material-ui.module";
import { HttpClientModule, HttpClient } from "@angular/common/http";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { TableModule } from "primeng/table";
import { PolicyMngpolicyShareComponent } from "./policy-mngpolicy-share/policy-mngpolicy-share.component";
import { PolicyMngpolicyViewautoContModifyComponent } from "./policy-mngpolicy-viewauto-cont-modify/policy-mngpolicy-viewauto-cont-modify.component";
import { PolicyMngpolicyViewautoContractComponent } from "./policy-mngpolicy-viewauto-contract/policy-mngpolicy-viewauto-contract.component";
import { PolicyMngpolicyViewautoSubscriberComponent } from "./policy-mngpolicy-viewauto-subscriber/policy-mngpolicy-viewauto-subscriber.component";
import { PolicyMngpolicyViewautoSummaryComponent } from "./policy-mngpolicy-viewauto-summary/policy-mngpolicy-viewauto-summary.component";
import { PolicyMngpolicyViewautoVehicleComponent } from "./policy-mngpolicy-viewauto-vehicle/policy-mngpolicy-viewauto-vehicle.component";
import { PolicyMngpolicyViewbenfAddpopupComponent } from "./policy-mngpolicy-viewbenf-addpopup/policy-mngpolicy-viewbenf-addpopup.component";
import { PolicyMngpolicyViewbenfEditpopupComponent } from "./policy-mngpolicy-viewbenf-editpopup/policy-mngpolicy-viewbenf-editpopup.component";
import { PolicyMngpolicyViewbenfComponent } from "./policy-mngpolicy-viewbenf/policy-mngpolicy-viewbenf.component";
import { PolicyMngpolicyViewcontModifyComponent } from "./policy-mngpolicy-viewcont-modify/policy-mngpolicy-viewcont-modify.component";
import { PolicyMngpolicyViewcontComponent } from "./policy-mngpolicy-viewcont/policy-mngpolicy-viewcont.component";
import { PolicyMngpolicyViewdocComponent } from "./policy-mngpolicy-viewdoc/policy-mngpolicy-viewdoc.component";
import { PolicyMngpolicyViewgaranModifyComponent } from "./policy-mngpolicy-viewgaran-modify/policy-mngpolicy-viewgaran-modify.component";
import { PolicyMngpolicyViewgaranComponent } from "./policy-mngpolicy-viewgaran/policy-mngpolicy-viewgaran.component";
import { PolicyMngpolicyViewinsComponent } from "./policy-mngpolicy-viewins/policy-mngpolicy-viewins.component";
import { PolicyMngpolicyViewlifebenfAddpopupComponent } from "./policy-mngpolicy-viewlifebenf-addpopup/policy-mngpolicy-viewlifebenf-addpopup.component";
import { PolicyMngpolicyViewlifebenfEditpopupComponent } from "./policy-mngpolicy-viewlifebenf-editpopup/policy-mngpolicy-viewlifebenf-editpopup.component";
import { PolicyMngpolicyViewlifebenfComponent } from "./policy-mngpolicy-viewlifebenf/policy-mngpolicy-viewlifebenf.component";
import { PolicyMngpolicyViewlifecontMdfyOthersComponent } from "./policy-mngpolicy-viewlifecont-mdfy-others/policy-mngpolicy-viewlifecont-mdfy-others.component";
import { PolicyMngpolicyViewlifecontMdfyStatusComponent } from "./policy-mngpolicy-viewlifecont-mdfy-status/policy-mngpolicy-viewlifecont-mdfy-status.component";
import { PolicyMngpolicyViewlifecontMdfyComponent } from "./policy-mngpolicy-viewlifecont-mdfy/policy-mngpolicy-viewlifecont-mdfy.component";
import { PolicyMngpolicyViewlifecontComponent } from "./policy-mngpolicy-viewlifecont/policy-mngpolicy-viewlifecont.component";
import { PolicyMngpolicyViewlifeinsMdfyComponent } from "./policy-mngpolicy-viewlifeins-mdfy/policy-mngpolicy-viewlifeins-mdfy.component";
import { PolicyMngpolicyViewlifeinsComponent } from "./policy-mngpolicy-viewlifeins/policy-mngpolicy-viewlifeins.component";
import { PolicyMngpolicyViewlifesubMdfyComponent } from "./policy-mngpolicy-viewlifesub-mdfy/policy-mngpolicy-viewlifesub-mdfy.component";
import { PolicyMngpolicyViewlifesubsMdfyBankComponent } from "./policy-mngpolicy-viewlifesubs-mdfy-bank/policy-mngpolicy-viewlifesubs-mdfy-bank.component";
import { PolicyMngpolicyViewlifesubsMdfyGenderComponent } from "./policy-mngpolicy-viewlifesubs-mdfy-gender/policy-mngpolicy-viewlifesubs-mdfy-gender.component";
import { PolicyMngpolicyViewlifesubsMdfyIdcardnatureComponent } from "./policy-mngpolicy-viewlifesubs-mdfy-idcardnature/policy-mngpolicy-viewlifesubs-mdfy-idcardnature.component";
import { PolicyMngpolicyViewlifesubsMdfyMatrimonialstatusComponent } from "./policy-mngpolicy-viewlifesubs-mdfy-matrimonialstatus/policy-mngpolicy-viewlifesubs-mdfy-matrimonialstatus.component";
import { PolicyMngpolicyViewlifesubsComponent } from "./policy-mngpolicy-viewlifesubs/policy-mngpolicy-viewlifesubs.component";
import { PolicyMngpolicyViewlifesummaryComponent } from "./policy-mngpolicy-viewlifesummary/policy-mngpolicy-viewlifesummary.component";
import { PolicyMngpolicyViewprotectaBenfComponent } from "./policy-mngpolicy-viewprotecta-benf/policy-mngpolicy-viewprotecta-benf.component";
import { PolicyMngpolicyViewprotectaContComponent } from "./policy-mngpolicy-viewprotecta-cont/policy-mngpolicy-viewprotecta-cont.component";
import { PolicyMngpolicyViewprotectaInsComponent } from "./policy-mngpolicy-viewprotecta-ins/policy-mngpolicy-viewprotecta-ins.component";
import { PolicyMngpolicyViewprotectaSubsComponent } from "./policy-mngpolicy-viewprotecta-subs/policy-mngpolicy-viewprotecta-subs.component";
import { PolicyMngpolicyViewprotectaSumryComponent } from "./policy-mngpolicy-viewprotecta-sumry/policy-mngpolicy-viewprotecta-sumry.component";
import { PolicyMngpolicyViewstprLifepolicyComponent } from "./policy-mngpolicy-viewstpr-lifepolicy/policy-mngpolicy-viewstpr-lifepolicy.component";
import { PolicyMngpolicyViewstprProtectaComponent } from "./policy-mngpolicy-viewstpr-protecta/policy-mngpolicy-viewstpr-protecta.component";
import { PolicyMngpolicyViewstprComponent } from "./policy-mngpolicy-viewstpr/policy-mngpolicy-viewstpr.component";
import { PolicyMngpolicyViewstprautoComponent } from "./policy-mngpolicy-viewstprauto/policy-mngpolicy-viewstprauto.component";
import { PolicyMngpolicyViewsummaryComponent } from "./policy-mngpolicy-viewsummary/policy-mngpolicy-viewsummary.component";
import { PolicyMngpolicyViewvhclModifyComponent } from "./policy-mngpolicy-viewvhcl-modify/policy-mngpolicy-viewvhcl-modify.component";
import { PolicyMngpolicyViewvhclComponent } from "./policy-mngpolicy-viewvhcl/policy-mngpolicy-viewvhcl.component";
import { PolicyValidateOtpPopupComponent } from "./policy-validate-otp-popup/policy-validate-otp-popup.component";
import { MAT_DATE_LOCALE } from "@angular/material/core";
import { CstmzoneCstmgendocComponent } from "./cstmzone-cstmgendoc/cstmzone-cstmgendoc.component";
import { ThousandsSeparatorModule } from "&app/@core/directives";
import { SharedModule } from "../../../@shares/share.module";
import { PolicyMotoViewStepperComponent } from "./policy-moto-view-stepper/policy-moto-view-stepper.component";
import { ContractInfoFormsComponent } from "./policy-moto-view-stepper/contract-info-forms/contract-info-forms.component";
import { SubscriberInfoFormsComponent } from "./policy-moto-view-stepper/subscriber-info-forms/subscriber-info-forms.component";
import { InsuredInfoFormsComponent } from "./policy-moto-view-stepper/insured-info-forms/insured-info-forms.component";
import { SommaryMotoViewComponent } from "./policy-moto-view-stepper/sommary-moto-view/sommary-moto-view.component";
import { MatTableModule } from "@angular/material/table";
import { MatIconModule } from "@angular/material/icon";
import { MatDatepickerModule } from "@angular/material/datepicker";

@NgModule({
  declarations: [
    PoliciesComponent,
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
    PolicyValidateOtpPopupComponent,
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

    CstmzoneCstmgendocComponent,
    PolicyMotoViewStepperComponent,
    ContractInfoFormsComponent,
    SubscriberInfoFormsComponent,
    InsuredInfoFormsComponent,

    SommaryMotoViewComponent,
  ],
  imports: [
    CommonModule,
    PoliciesRoutingModule,
    RouterModule,
    FormsModule,
    ThousandsSeparatorModule,
    ReactiveFormsModule,
    HttpClientModule,
    CustomMaterialModule,
    TableModule,
    MatTableModule,
    MatIconModule,
    MatDatepickerModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
    SharedModule,
  ],
  providers: [TranslationService, { provide: MAT_DATE_LOCALE, useValue: "fr" }],
})
export class PoliciesModule {}
