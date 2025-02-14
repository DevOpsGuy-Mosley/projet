import { NgModule } from "@angular/core";
import { CommonModule, CurrencyPipe, DecimalPipe } from "@angular/common";

import { AzVoyageRoutingModule } from "./az-voyage-routing.module";
import { AzVoyageComponent } from "./az-voyage.component";
import { ThousandsSeparatorModule } from "&app/@core/directives";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { MatStepperModule } from "@angular/material/stepper";
import { HttpLoaderFactory } from "&app/app.module";
import { HttpClient } from "@angular/common/http";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { TranslationService } from "&app/@core/utils";
import { MAT_DATE_LOCALE } from "@angular/material/core";
import { AzVoyageFormsComponent } from "./az-voyage-forms/az-voyage-forms.component";
import { GetquoteModule } from "../getquote.module";
import { AzVoyageViewsComponent } from "./az-voyage-views/az-voyage-views.component";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatButtonModule } from "@angular/material/button";
import { MatSelectModule } from "@angular/material/select";
import { MatIconModule } from "@angular/material/icon";
import { MatAutocompleteModule } from "@angular/material/autocomplete";

@NgModule({
  declarations: [
    AzVoyageComponent,
    AzVoyageFormsComponent,
    AzVoyageViewsComponent,
  ],
  imports: [
    CommonModule,
    AzVoyageRoutingModule,
    RouterModule,
    FormsModule,
    MatStepperModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    ThousandsSeparatorModule,
    MatDatepickerModule,
    MatSelectModule,
    MatButtonModule,
    MatAutocompleteModule,
    MatIconModule,
    GetquoteModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
  ],

  providers: [
    TranslationService,
    CurrencyPipe,
    DecimalPipe,
    { provide: MAT_DATE_LOCALE, useValue: "fr" },
  ],
})
export class AzVoyageModule {}
