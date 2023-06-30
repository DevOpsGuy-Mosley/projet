import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AgentLoginActvtacntComponent } from './agent-login-actvtacnt/agent-login-actvtacnt.component';
import { AgentLoginComponent } from './agent-login/agent-login.component';
import { NotFoundComponent } from './not-found/not-found.component';

const routes: Routes = [
  { path: '', redirectTo: '/Login', pathMatch: 'full' },
  { path: '', loadChildren: () => import('./agent-modules/agent-modules.module').then(m => m.AgentModulesModule) },
  // {path:'**',component:NotFoundComponent},

  // {path:'',loadChildren:()=>import('./agent-login/agent-login.component').then((m)=>m.AgentLoginComponent)},

  // {
  //   path: 'Login',
  //  component: AgentLoginComponent},
  {
    path: 'Login',
    component: AgentLoginComponent
  },
  {
    path: 'ActivateAccount',
    component: AgentLoginActvtacntComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
