import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AgentAdminComponent } from "./agent-admin.component";

const routes: Routes = [
  {
    path: "",
    component: AgentAdminComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AgentAdminRoutingModule {}
