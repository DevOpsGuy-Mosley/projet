import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { AuthRoutingModule } from "./auth-routing.module";
import { AgentLoginActivationWarnPopupComponent } from "./agent-login-activation-warn-popup/agent-login-activation-warn-popup.component";
import { AgentLoginActvtacntComponent } from "./agent-login-actvtacnt/agent-login-actvtacnt.component";
import { AgentLoginHeaderbarComponent } from "./agent-login-headerbar/agent-login-headerbar.component";
import { AgentLoginComponent } from "./agent-login/agent-login.component";
import { HttpClient } from "@angular/common/http";
import { ReactiveFormsModule } from "@angular/forms";

import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { BreadcrumbModule } from "primeng/breadcrumb";
import { ToastModule } from "primeng/toast";
import { HttpLoaderFactory } from "../../app.module";
import { TokenStorageService } from "../services/token-service/token-storage.service";
import { TranslationService } from "../utils";
import { CookieService } from "ngx-cookie-service";
import { MatIconModule } from "@angular/material/icon";
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from "@angular/material/card";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatMenuModule } from "@angular/material/menu";
import { MatProgressBarModule } from "@angular/material/progress-bar";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { MatSelectModule } from "@angular/material/select";

@NgModule({
  declarations: [
    AgentLoginComponent,
    AgentLoginHeaderbarComponent,
    AgentLoginActvtacntComponent,
    AgentLoginActivationWarnPopupComponent,
  ],
  imports: [
    CommonModule,
    AuthRoutingModule,
    MatProgressBarModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatMenuModule,
    MatCardModule,
    MatIconModule,
    ToastModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    BreadcrumbModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
  ],
  providers: [TokenStorageService, TranslationService, CookieService],
})
export class AuthModule {}
