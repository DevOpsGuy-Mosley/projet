import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { AgentSalesRoutingModule } from "./agent-sales-routing.module";
import { AgentSalesComponent } from "./agent-sales.component";

@NgModule({
  declarations: [AgentSalesComponent],
  imports: [CommonModule, AgentSalesRoutingModule],
})
export class AgentSalesModule {}
