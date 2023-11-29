import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ClaimMngclaimComponent } from "./claim-mngclaim/claim-mngclaim.component";
import { ClaimsComponent } from "./claims.component";
import { ClaimMngclaimViewModifyComponent } from "./claim-mngclaim-view-modify/claim-mngclaim-view-modify.component";
import { ClaimMngclaimViewComponent } from "./claim-mngclaim-view/claim-mngclaim-view.component";

const routes: Routes = [
  {
    path: "",
    component: ClaimsComponent,
    children: [
      {
        path: "",
        redirectTo: "ManageClaims",
        pathMatch: "full",
      },
      {
        path: "ManageClaims",
        component: ClaimMngclaimComponent,
      },
      {
        path: "ManageClaimsView",
        component: ClaimMngclaimViewComponent,
      },
      {
        path: "ManageClaimsViewModify",
        component: ClaimMngclaimViewModifyComponent,
      },
      // {
      //   path:'ManageClaimsInitiateClaimMature',
      //   component:ClaimMngclaimInitComponent
      // },
      // {
      //   path:'ManageClaimsInitiateClaimActive',
      //   component:ClaimMngclaimInitactiveStprComponent
      // }
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ClaimsRoutingModule {}
