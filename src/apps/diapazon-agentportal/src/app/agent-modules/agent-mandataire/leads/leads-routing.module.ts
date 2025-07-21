import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { LeadsComponent } from "./leads.component";
import { LeadsAddleadComponent } from "./leads-addlead/leads-addlead.component";
import { LeadsListComponent } from "./leads-list/leads-list.component";
import { LeadsViewleadComponent } from "./leads-viewlead/leads-viewlead.component";

const routes: Routes = [
  {
    path: "",
    component: LeadsComponent,
    children: [
      { path: "", component: LeadsListComponent, pathMatch: "full" },
      {
        path: "List",
        component: LeadsListComponent,
      },
      {
        path: "AddLead",
        component: LeadsAddleadComponent,
      },
      {
        path: "EditLead/:leadId",
        component: LeadsViewleadComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LeadsRoutingModule {}
