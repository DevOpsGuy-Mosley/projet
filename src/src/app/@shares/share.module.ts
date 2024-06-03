import { ModuleWithProviders, NgModule } from "@angular/core";
import { CommonModule, DatePipe } from "@angular/common";
import { MatLegacyButtonModule as MatButtonModule } from "@angular/material/legacy-button";
import { MatLegacyCardModule as MatCardModule } from "@angular/material/legacy-card";
import { MatLegacyFormFieldModule as MatFormFieldModule } from "@angular/material/legacy-form-field";
import { MatLegacyInputModule as MatInputModule } from "@angular/material/legacy-input";
import { MatLegacyMenuModule as MatMenuModule } from "@angular/material/legacy-menu";
import { MatLegacyProgressBarModule as MatProgressBarModule } from "@angular/material/legacy-progress-bar";
import { MatLegacyProgressSpinnerModule as MatProgressSpinnerModule } from "@angular/material/legacy-progress-spinner";
import { MatLegacySelectModule as MatSelectModule } from "@angular/material/legacy-select";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ToastModule } from "primeng/toast";
import { MatLegacyCheckboxModule as MatCheckboxModule } from "@angular/material/legacy-checkbox";
import { MAT_DATE_LOCALE, MatNativeDateModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatLegacyDialogModule as MatDialogModule } from "@angular/material/legacy-dialog";
import { MatDividerModule } from "@angular/material/divider";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatGridListModule } from "@angular/material/grid-list";
import { MatIconModule } from "@angular/material/icon";
import { MatLegacyListModule as MatListModule } from "@angular/material/legacy-list";
import { MatLegacyPaginatorModule as MatPaginatorModule } from "@angular/material/legacy-paginator";
import { MatLegacyRadioModule as MatRadioModule } from "@angular/material/legacy-radio";
import { MatSidenavModule } from "@angular/material/sidenav";
import { MatStepperModule } from "@angular/material/stepper";
import { MatLegacyTableModule as MatTableModule } from "@angular/material/legacy-table";
import { MatLegacyTabsModule as MatTabsModule } from "@angular/material/legacy-tabs";
import { MatToolbarModule } from "@angular/material/toolbar";
import { AngularSignaturePadModule } from "@almothafar/angular-signature-pad";
import { ButtonModule } from "primeng/button";
import { ChartModule } from "primeng/chart";
import { RippleModule } from "primeng/ripple";
import {
  HTTP_INTERCEPTORS,
  HttpClient,
  HttpClientModule,
} from "@angular/common/http";
import { TranslateHttpLoader } from "@ngx-translate/http-loader";
import { RouterModule } from "@angular/router";

import { TableModule } from "primeng/table";
import { Error500PagesComponent } from "./components/error500-pages/error500-pages.component";
import { UniversalApiInterceptorService } from "&app/@core/interceptors/universalApiInterceptor/universal-api-interceptor.service";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { MatLegacyChipsModule as MatChipsModule } from "@angular/material/legacy-chips";
import { MatLegacyAutocompleteModule as MatAutocompleteModule } from "@angular/material/legacy-autocomplete";
import { ThousandsSeparatorDirective } from "&app/@core/directives/thousands-separator.directive";
import { ThousandsSeparatorModule } from "&app/@core/directives";
import { Error400PagesComponent } from "./components/error400-pages/error400-pages.component";
import { FootersComponent } from "./components/footers/footers.component";
import { LoadersComponent } from "./components/loaders/loaders.component";
import { PaymentMethodeViewComponent } from "./components/payment-methode-view/payment-methode-view.component";
import { PaymentProcessModalesComponent } from "./components/payment-process-modales/payment-process-modales.component";
import { PaymentByOrangeProcessComponent } from "./components/payment-by-orange-process/payment-by-orange-process.component";
import { PaymentBywaveProcessComponent } from "./components/payment-bywave-process/payment-bywave-process.component";
import { PaymentBymoovProcessComponent } from "./components/payment-bymoov-process/payment-bymoov-process.component";
import { PaymentByMtnProcessComponent } from "./components/payment-by-mtn-process/payment-by-mtn-process.component";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { PaymentfailedComponent } from "./components/paymentfailed/paymentfailed.component";
import { SouscriptionMotorsCorrectInfosComponent } from "./components/souscription-motors-correct-infos/souscription-motors-correct-infos.component";
import { MotorsOverallConditionComponent } from "./components/motors-overall-condition/motors-overall-condition.component";

import { GuarantieesIncludedViewComponent } from "./components/guarantiees-included-view/guarantiees-included-view.component";
import { PaymentContractGenerationViewComponent } from "./components/payment-contract-generation-view/payment-contract-generation-view.component";
import { PaymentRetrocommissionViewComponent } from "./components/payment-retrocommission-view/payment-retrocommission-view.component";
import { TablesComponent } from "./components/tables/tables.component";
import { DropdownModule } from "primeng/dropdown";
import { InputTextModule } from "primeng/inputtext";
import { CardsComponent } from "./components/cards/cards.component";
import { DialogComponent } from "./components/dialog/dialog.component";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http);
}

const MAT_MODULES = [
  MatFormFieldModule,
  MatInputModule,
  MatButtonModule,
  MatMenuModule,
  MatChipsModule,
  MatCardModule,
  MatProgressSpinnerModule,
  MatSelectModule,
  MatToolbarModule,
  MatDividerModule,
  MatProgressBarModule,
  MatStepperModule,
  MatTabsModule,
  MatTableModule,
  TableModule,
  MatPaginatorModule,
  MatIconModule,
  MatGridListModule,
  MatNativeDateModule,
  MatDatepickerModule,
  MatCheckboxModule,
  MatRadioModule,
  MatDialogModule,
  MatSidenavModule,
  MatListModule,
  MatExpansionModule,
  MatAutocompleteModule,
  DropdownModule,
  ButtonModule,
  InputTextModule,
];

const AUTHER_MODULES = [
  FormsModule,
  // DropdownModule,
  ThousandsSeparatorModule,
  ReactiveFormsModule,
  ToastModule,
  DropdownModule,
  ButtonModule,
  RippleModule,
  ChartModule,
  AngularSignaturePadModule,
  CommonModule,
  RouterModule,
  HttpClientModule,
  // BreadcrumbModule,
];

export const TRANSLATE_MODULES = [
  TranslateModule.forRoot({
    loader: {
      provide: TranslateLoader,
      useFactory: HttpLoaderFactory,
      deps: [HttpClient],
    },
  }),
];

const COMPONENTS_MODULES = [
  Error500PagesComponent,
  ThousandsSeparatorDirective,
  Error400PagesComponent,
  FootersComponent,
  LoadersComponent,
  PaymentMethodeViewComponent,
  PaymentProcessModalesComponent,
  PaymentByOrangeProcessComponent,
  PaymentBywaveProcessComponent,
  PaymentBymoovProcessComponent,
  PaymentByMtnProcessComponent,
  PaymentfailedComponent,
  SouscriptionMotorsCorrectInfosComponent,
  MotorsOverallConditionComponent,
  GuarantieesIncludedViewComponent,
  PaymentContractGenerationViewComponent,
  PaymentRetrocommissionViewComponent,
  TablesComponent,
  CardsComponent,
  DialogComponent,
];

@NgModule({
  declarations: [...COMPONENTS_MODULES],
  imports: [...MAT_MODULES, ...AUTHER_MODULES, ...TRANSLATE_MODULES],
  exports: [...MAT_MODULES, ...AUTHER_MODULES, ...COMPONENTS_MODULES],
  providers: [DatePipe, QuoteBuyServiceService, ValidateDateOfBirthService],
})
export class SharedModule {
  static forRoot(): ModuleWithProviders<SharedModule> {
    return {
      ngModule: SharedModule,

      providers: [
        { provide: MAT_DATE_LOCALE, useValue: "en-CA" },
        {
          provide: HTTP_INTERCEPTORS,
          useClass: UniversalApiInterceptorService,
          multi: true,
        },
        BasicLoaderService,
      ],
    };
  }
}
