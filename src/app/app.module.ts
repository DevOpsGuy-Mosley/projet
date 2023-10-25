import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClient, HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';

import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NotFoundComponent } from './not-found/not-found.component';
import { FormsModule } from '@angular/forms';

import { MAT_DATE_LOCALE } from '@angular/material/core';
import { BreadcrumbModule } from 'primeng/breadcrumb';

import '@angular/common/locales/global/fr';
import { AgentModulesModule } from './agent-modules/agent-modules.module';
import { AuthModule } from './auth/auth.module';
import { UniversalApiInterceptorService } from './@core/interceptors/universalApiInterceptor/universal-api-interceptor.service';
import { ThousandsSeparatorDirective } from './@core/directives/thousands-separator.directive';
import { ToastrModule } from 'ngx-toastr';
import { Error500PagesComponent } from './@shares/components/error500-pages/error500-pages.component';
import { SharedModule } from './@shares/share/share.module';


export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http);
}

@NgModule({
  declarations: [
    AppComponent,
    NotFoundComponent,
    ThousandsSeparatorDirective,
  ],
  imports: [
    AgentModulesModule,
    AuthModule,
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    FormsModule,
    BreadcrumbModule,
    SharedModule.forRoot(),
    ToastrModule.forRoot(),
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
  ],
  exports: [
   ThousandsSeparatorDirective
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
