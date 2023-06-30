import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClient, HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';

import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';

import { MatMenuModule } from '@angular/material/menu';
import { MatCardModule } from '@angular/material/card';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NotFoundComponent } from './not-found/not-found.component';
import { AgentLoginComponent } from './agent-login/agent-login.component';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { AgentLoginHeaderbarComponent } from './agent-login-headerbar/agent-login-headerbar.component';
import { LoaderInterceptorService } from './interceptor/loader-interceptor.service';
import { AgentLoginActvtacntComponent } from './agent-login-actvtacnt/agent-login-actvtacnt.component';
import { ToastModule } from 'primeng/toast';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MAT_DATE_LOCALE } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { BreadcrumbModule } from 'primeng/breadcrumb';

import '@angular/common/locales/global/fr';
import { AgentLoginActivationWarnPopupComponent } from './agent-login-activation-warn-popup/agent-login-activation-warn-popup.component';
import { AgentModulesModule } from './agent-modules/agent-modules.module';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http);
}

@NgModule({
  declarations: [
    AppComponent,
    NotFoundComponent,
    AgentLoginComponent,
    AgentLoginHeaderbarComponent,
    AgentLoginActvtacntComponent,
    AgentLoginActivationWarnPopupComponent
  ],
  imports: [
    MatProgressBarModule,
    AgentModulesModule,
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatMenuModule,
    MatCardModule,
    ToastModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    BreadcrumbModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    })
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: LoaderInterceptorService, multi: true },
    { provide: MAT_DATE_LOCALE, useValue: 'en-CA' }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
