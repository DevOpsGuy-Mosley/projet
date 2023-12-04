import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { CstmzoneCstmchngreqComponent } from "./cstmzone-cstmchngreq/cstmzone-cstmchngreq.component";
import { CstmzoneCstmgendocComponent } from "./cstmzone-cstmgendoc/cstmzone-cstmgendoc.component";
import { CstmzoneCstmqueriesComponent } from "./cstmzone-cstmqueries/cstmzone-cstmqueries.component";
import { CstmzoneCustomerdtlsComponent } from "./cstmzone-customerdtls/cstmzone-customerdtls.component";
import { CustomerZoneComponent } from "./customer-zone.component";

const routes: Routes = [
  {
    path: "",
    component: CustomerZoneComponent,
    children: [
      {
        path: "",
        redirectTo: "Customer",
        pathMatch: "full",
      },
      {
        path: "Customer",
        component: CstmzoneCustomerdtlsComponent,
      },
      {
        path: "Queries",
        component: CstmzoneCstmqueriesComponent,
      },
      {
        path: "ChangeRequests",
        component: CstmzoneCstmchngreqComponent,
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
export class CustomerZoneRoutingModule {}
