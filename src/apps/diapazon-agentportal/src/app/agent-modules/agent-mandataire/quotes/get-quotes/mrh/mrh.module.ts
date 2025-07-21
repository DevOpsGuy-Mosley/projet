import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { MrhRoutingModule } from "./mrh-routing.module";
import { MrhComponent } from "./mrh.component";
import { ReactiveFormsModule } from "@angular/forms";
import { MatStepperModule } from "@angular/material/stepper";
import { HttpLoaderFactory } from "&app/app.module";
import { HttpClient } from "@angular/common/http";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { MrhSimulationFormsComponent } from "./mrh-simulation-forms/mrh-simulation-forms.component";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatIconModule } from "@angular/material/icon";
import { TranslationService } from "&app/@core/utils";
import { MAT_DATE_LOCALE, MatOptionModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MrhSimulationViewsComponent } from "./mrh-simulation-views/mrh-simulation-views.component";
import { ThousandsSeparatorModule } from "&app/@core/directives";
import { MatButtonModule } from "@angular/material/button";

@NgModule({
  declarations: [
    MrhComponent,
    MrhSimulationFormsComponent,
    MrhSimulationViewsComponent,
  ],
  providers: [TranslationService, { provide: MAT_DATE_LOCALE, useValue: "fr" }],
  imports: [
    CommonModule,
    MrhRoutingModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatOptionModule,
    MatInputModule,
    MatStepperModule,
    MatButtonModule,
    MatDatepickerModule,
    ThousandsSeparatorModule,
    MatIconModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
  ],
})
export class MrhModule {}
