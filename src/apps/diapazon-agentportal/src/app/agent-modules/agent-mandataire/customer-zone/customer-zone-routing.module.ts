import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { CstmzoneCstmchngreqComponent } from "./cstmzone-cstmchngreq/cstmzone-cstmchngreq.component";
import { CstmzoneCstmqueriesComponent } from "./cstmzone-cstmqueries/cstmzone-cstmqueries.component";
import { CustomerzoneCustomerComponent } from "./cstmzone-customerdtls/customozone-customer.component";
import { CustomerZoneComponent } from "./customer-zone.component";
import { CustomerZoneCustomerAddComponent } from "./customer-zone-customer/app-cstmzone-customerd-add.component";
import { CustomerzoneCustomerEditComponent } from "./customozone-customer-edit/cstmzone-customer-edit.component";
import { CustomerzoneEditQueryComponent } from "./customerzone-edit-queries/customerzone-edit-query.component";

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
        component: CustomerzoneCustomerComponent,
      },
      {
        path: "EditCustomer",
        component: CustomerZoneCustomerAddComponent,
      },
      {
        path: "EditCustomer/:idDiapazon",
        component: CustomerzoneCustomerEditComponent,
      },
      {
        path: "Queries",
        component: CstmzoneCstmqueriesComponent,
      },
      {
        path: "EditQuery",
        component: CustomerzoneEditQueryComponent,
      },
      {
        path: "ChangeRequests",
        component: CstmzoneCstmchngreqComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CustomerZoneRoutingModule {}
