import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AgntcrnrConectreqComponent } from './agntcrnr-conectreq/agntcrnr-conectreq.component';
import { AgentCornerComponent } from './agent-corner.component';
import { AgntcrnrCstmrmtngsComponent } from './agntcrnr-cstmrmtngs/agntcrnr-cstmrmtngs.component';
import { AgntcrnrMngnotifyComponent } from './agntcrnr-mngnotify/agntcrnr-mngnotify.component';
import { AgntcrnrPayclctComponent } from './agntcrnr-payclct/agntcrnr-payclct.component';

const routes: Routes = [
  {
    path:'',
    component:AgentCornerComponent,
    children:[
      {
        path: '', redirectTo: "/AgentCorner/ConnectionRequest", pathMatch: "full"
      },
      {
        path: 'ConnectionRequest',
        component: AgntcrnrConectreqComponent
      },
      {
        path: 'PaymentCollection',
        component: AgntcrnrPayclctComponent
      },
      {
        path: 'ManageNotifications',
        component: AgntcrnrMngnotifyComponent
      },
      {
        path: 'CustomerMeetings',
        component: AgntcrnrCstmrmtngsComponent
      },
      { path: '**', component: AgntcrnrConectreqComponent}
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AgentCornerRoutingModule { }
