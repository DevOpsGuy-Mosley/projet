import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { LeadsRoutingModule } from "./leads-routing.module";
import { LeadsAddleadComponent } from "./leads-addlead/leads-addlead.component";
import { LeadsComponent } from "./leads.component";

import { HttpLoaderFactory, TranslationService } from "&app/@core/utils";
import { CustomMaterialModule } from "&app/@shares/modules/custom-material-ui.module";
import { HttpClientModule, HttpClient } from "@angular/common/http";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { TableModule } from "primeng/table";
import { LeadsOtpFailurepopupComponent } from "./leads-otp-failurepopup/leads-otp-failurepopup.component";
import { LeadsOtpPopupComponent } from "./leads-otp-popup/leads-otp-popup.component";
import { LeadsOtpSuccesspopupComponent } from "./leads-otp-successpopup/leads-otp-successpopup.component";
import { LeadsUploadleadFailurepopupComponent } from "./leads-uploadlead-failurepopup/leads-uploadlead-failurepopup.component";
import { LeadsUploadleadSuccesspopupComponent } from "./leads-uploadlead-successpopup/leads-uploadlead-successpopup.component";
import { LeadsUploadleadComponent } from "./leads-uploadlead/leads-uploadlead.component";
import { LeadsViewleadComponent } from "./leads-viewlead/leads-viewlead.component";
import { UserService } from "&app/@core/services/user-service";
import { ThousandsSeparatorModule } from "&app/@core/directives";
import { MAT_DATE_LOCALE } from "@angular/material/core";
import {
  MatCheckboxModule,
  MAT_CHECKBOX_DEFAULT_OPTIONS,
  MatCheckboxDefaultOptions,
} from "@angular/material/checkbox";
import { MatTableModule } from "@angular/material/table";
import { SharedModule } from "../../../@shares/share.module";
import { MatDialogModule, MatDialogRef } from "@angular/material/dialog";
import { MatButtonModule } from "@angular/material/button";
import { LeadsListComponent } from "./leads-list/leads-list.component";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";
import { MatCardModule } from "@angular/material/card";
@NgModule({
  declarations: [
    LeadsComponent,
    LeadsAddleadComponent,
    LeadsViewleadComponent,
    LeadsUploadleadComponent,
    LeadsUploadleadSuccesspopupComponent,
    LeadsUploadleadFailurepopupComponent,
    LeadsOtpPopupComponent,
    LeadsOtpSuccesspopupComponent,
    LeadsOtpFailurepopupComponent,
    LeadsListComponent,
  ],

  imports: [
    CommonModule,
    LeadsRoutingModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    CustomMaterialModule,
    ThousandsSeparatorModule,
    TableModule,
    MatCheckboxModule,
    MatTableModule,
    MatDialogModule,
    MatButtonModule,
    MatCardModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
    SharedModule,
  ],
  providers: [
    TranslationService,
    UserService,
    DialogService,
    { provide: MAT_DATE_LOCALE, useValue: "fr" },
    {
      provide: MAT_CHECKBOX_DEFAULT_OPTIONS,
      useValue: {
        clickAction: "check",
      } as MatCheckboxDefaultOptions,
    },
    {
      provide: MatDialogRef,
      useValue: {},
    },
  ],
})
export class LeadsModule {}
