import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AgentLoginActvtacntComponent } from "./agent-login-actvtacnt/agent-login-actvtacnt.component";
import { AgentLoginComponent } from "./agent-login/agent-login.component";

const routes: Routes = [
  {
    path: "",
    children: [
      { path: "", redirectTo: "/Login", pathMatch: "full" },
      {
        path: "Login",
        component: AgentLoginComponent,
      },
      {
        path: "ActivateAccount",
        component: AgentLoginActvtacntComponent,
      },
      { path: "**", component: AgentLoginComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AuthRoutingModule {}
