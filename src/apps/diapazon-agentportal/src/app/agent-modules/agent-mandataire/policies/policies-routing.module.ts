import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ClaimMngclaimIntApaComponent } from "../claims/claim-mngclaim-int-apa/claim-mngclaim-int-apa.component";
import { ClaimMngclaimIntAutostprComponent } from "../claims/claim-mngclaim-int-autostpr/claim-mngclaim-int-autostpr.component";
import { ClaimMngclaimIntLifeComponent } from "../claims/claim-mngclaim-int-life/claim-mngclaim-int-life.component";
import { PolicyMngpolicyComponent } from "./policy-mngpolicy/policy-mngpolicy.component";
import { PoliciesComponent } from "./policies.component";
import { PolicyMngpolicyViewstprLifepolicyComponent } from "./policy-mngpolicy-viewstpr-lifepolicy/policy-mngpolicy-viewstpr-lifepolicy.component";
import { PolicyMngpolicyViewstprProtectaComponent } from "./policy-mngpolicy-viewstpr-protecta/policy-mngpolicy-viewstpr-protecta.component";
import { PolicyMngpolicyViewstprComponent } from "./policy-mngpolicy-viewstpr/policy-mngpolicy-viewstpr.component";
import { PolicyMngpolicyViewstprautoComponent } from "./policy-mngpolicy-viewstprauto/policy-mngpolicy-viewstprauto.component";
import { CstmzoneCstmgendocComponent } from "./cstmzone-cstmgendoc/cstmzone-cstmgendoc.component";
import { PolicyMotoViewStepperComponent } from "./policy-moto-view-stepper/policy-moto-view-stepper.component";

const routes: Routes = [
  {
    path: "",
    component: PoliciesComponent,
    children: [
      {
        path: "",
        pathMatch: "full",
        component: PolicyMngpolicyComponent,
      },
      {
        path: "ManagePolicies",
        component: PolicyMngpolicyComponent,
      },
      {
        path: "ManagePolicyViewLife/:contractNumber",
        component: PolicyMngpolicyViewstprLifepolicyComponent,
      },

      {
        path: "ManagePolicyViewAPA/:contractNumber",
        component: PolicyMngpolicyViewstprComponent,
      },

      {
        path: "ManagePolicyViewAuto/:contractNumber",
        component: PolicyMngpolicyViewstprautoComponent,
      },

      {
        path: "ManagePolicyViewProtecta",
        component: PolicyMngpolicyViewstprProtectaComponent,
      },

      {
        path: "ManagePolicyInitiateClaimApa",
        component: ClaimMngclaimIntApaComponent,
      },
      {
        path: "ManagePolicyInitiateClaimAuto",
        component: ClaimMngclaimIntAutostprComponent,
      },
      {
        path: "ManagePolicyViewMoto/:contractNumber",
        component: PolicyMotoViewStepperComponent,
      },
      {
        path: "ManagePolicyInitiateClaimLife",
        component: ClaimMngclaimIntLifeComponent,
      },
      {
        path: "GenerateDocuments",
        component: CstmzoneCstmgendocComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PoliciesRoutingModule {}
