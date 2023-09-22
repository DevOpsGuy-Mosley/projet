import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AgentAdminRoutingModule } from './agent-admin-routing.module';
import { AgentAdminComponent } from './agent-admin.component';


@NgModule({
  declarations: [AgentAdminComponent],
  imports: [
    CommonModule,
    AgentAdminRoutingModule
  ]
})
export class AgentAdminModule { }
