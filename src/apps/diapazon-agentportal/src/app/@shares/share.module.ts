import { ModuleWithProviders, NgModule } from "@angular/core";
import { CommonModule, DatePipe } from "@angular/common";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ToastModule } from "primeng/toast";
import { MAT_DATE_LOCALE, MatNativeDateModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatDividerModule } from "@angular/material/divider";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatGridListModule } from "@angular/material/grid-list";
import { MatIconModule } from "@angular/material/icon";
import { MatSidenavModule } from "@angular/material/sidenav";
import { MatStepperModule } from "@angular/material/stepper";
import { MatToolbarModule } from "@angular/material/toolbar";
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
import { ThousandsSeparatorDirective } from "&app/@core/directives/thousands-separator.directive";
import { ThousandsSeparatorModule } from "&app/@core/directives";
import { Error400PagesComponent } from "./components/error400-pages/error400-pages.component";
import { FootersComponent } from "./components/footers/footers.component";
import { LoadersComponent } from "./components/loaders/loaders.component";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { MatAutocompleteModule } from "@angular/material/autocomplete";
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from "@angular/material/card";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatChipsModule } from "@angular/material/chips";
import { MatDialogModule } from "@angular/material/dialog";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatListModule } from "@angular/material/list";
import { MatMenuModule } from "@angular/material/menu";
import { MatPaginatorModule } from "@angular/material/paginator";
import { MatProgressBarModule } from "@angular/material/progress-bar";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { MatRadioModule } from "@angular/material/radio";
import { MatSelectModule } from "@angular/material/select";
import { MatTableModule } from "@angular/material/table";
import { MatTabsModule } from "@angular/material/tabs";
import { DropdownModule } from "primeng/dropdown";
import { InputTextModule } from "primeng/inputtext";
import { CardsComponent } from "./components/cards/cards.component";
import { DialogComponent } from "./components/dialog/dialog.component";
import { GuarantieesIncludedViewComponent } from "./components/guarantiees-included-view/guarantiees-included-view.component";
import { MotorsOverallConditionComponent } from "./components/motors-overall-condition/motors-overall-condition.component";
import { PaymentByMtnProcessComponent } from "./components/payment-by-mtn-process/payment-by-mtn-process.component";
import { PaymentByOrangeProcessComponent } from "./components/payment-by-orange-process/payment-by-orange-process.component";
import { PaymentBymoovProcessComponent } from "./components/payment-bymoov-process/payment-bymoov-process.component";
import { PaymentBywaveProcessComponent } from "./components/payment-bywave-process/payment-bywave-process.component";
import { PaymentContractGenerationViewComponent } from "./components/payment-contract-generation-view/payment-contract-generation-view.component";
import { PaymentMethodeViewComponent } from "./components/payment-methode-view/payment-methode-view.component";
import { PaymentProcessModalesComponent } from "./components/payment-process-modales/payment-process-modales.component";
import { PaymentRetrocommissionViewComponent } from "./components/payment-retrocommission-view/payment-retrocommission-view.component";
import { PaymentfailedComponent } from "./components/paymentfailed/paymentfailed.component";
import { SouscriptionMotorsCorrectInfosComponent } from "./components/souscription-motors-correct-infos/souscription-motors-correct-infos.component";
import { TablesComponent } from "./components/tables/tables.component";
import { SubscriptionPaymentFormsComponent } from "./components/subscription-payment-forms/subscription-payment-forms.component";
import { InfoDialogComponent } from "./components/info-dialog/info-dialog.component";
import { SignaturePadComponent } from "./components/signature-pad/signature-pad.component";
import { SignatureFieldComponent } from "./components/signature-pad/signature-field/signature-field.component";
import { SignatureViewComponent } from "./components/signature-pad/signature-view/signature-view.component";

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
  SubscriptionPaymentFormsComponent,
  InfoDialogComponent,
  SignaturePadComponent,
  SignatureFieldComponent,
  SignatureViewComponent,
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
