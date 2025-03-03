import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { CustomerZoneRoutingModule } from "./customer-zone-routing.module";
import { CstmzoneCstmchngreqComponent } from "./cstmzone-cstmchngreq/cstmzone-cstmchngreq.component";
import { CstmzoneCstmpayatagentOtpComponent } from "./cstmzone-cstmpayatagent-otp/cstmzone-cstmpayatagent-otp.component";
import { CstmzoneCstmpayatagentSuccessmsgComponent } from "./cstmzone-cstmpayatagent-successmsg/cstmzone-cstmpayatagent-successmsg.component";
import { CstmzoneCstmqueriesCrtqueryComponent } from "./cstmzone-cstmqueries-crtquery/cstmzone-cstmqueries-crtquery.component";
import { CstmzoneCstmqueriesViewComponent } from "./cstmzone-cstmqueries-view/cstmzone-cstmqueries-view.component";
import { CstmzoneCstmqueriesVieweditComponent } from "./cstmzone-cstmqueries-viewedit/cstmzone-cstmqueries-viewedit.component";
import { CstmzoneCstmqueriesComponent } from "./cstmzone-cstmqueries/cstmzone-cstmqueries.component";
import { CustomerZoneCustomerAddComponent } from "./customer-zone-customer/app-cstmzone-customerd-add.component";
import { CustomerzoneCustomerComponent } from "./cstmzone-customerdtls/customozone-customer.component";
import { CustomerzoneCustomerEditComponent } from "./customozone-customer-edit/cstmzone-customer-edit.component";
import { CustomMaterialModule } from "&app/@shares/modules/custom-material-ui.module";
import { HttpClient, HttpClientModule } from "@angular/common/http";
import { ReactiveFormsModule } from "@angular/forms";
import { TranslateLoader, TranslateModule } from "@ngx-translate/core";
import { HttpLoaderFactory, TranslationService } from "&app/@core/utils";
import { TableModule } from "primeng/table";
import { RouterModule } from "@angular/router";
import { CustomerZoneComponent } from "./customer-zone.component";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { CustomerTransferComponent } from "./customer-transfer/customer-transfer.component";
import { MAT_DATE_LOCALE } from "@angular/material/core";
import { SharedModule } from "&app/@shares/share.module";
import { MatTableModule } from "@angular/material/table";
import { MatAutocompleteModule } from "@angular/material/autocomplete";
import { MatDialogModule, MatDialogRef } from "@angular/material/dialog";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";

@NgModule({
  declarations: [
    CustomerzoneCustomerComponent,
    CstmzoneCstmqueriesComponent,
    CstmzoneCstmchngreqComponent,
    CstmzoneCstmqueriesCrtqueryComponent,
    CstmzoneCstmqueriesVieweditComponent,

    CstmzoneCstmpayatagentOtpComponent,
    CstmzoneCstmpayatagentSuccessmsgComponent,
    CustomerZoneCustomerAddComponent,
    CstmzoneCstmqueriesViewComponent,
    CustomerzoneCustomerEditComponent,
    CustomerZoneComponent,
    CustomerTransferComponent,
  ],
  imports: [
    CommonModule,
    RouterModule,
    CustomerZoneRoutingModule,
    ReactiveFormsModule,
    HttpClientModule,
    CustomMaterialModule,
    TableModule,
    MatTableModule,
    MatAutocompleteModule,
    MatDialogModule,
    SharedModule,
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
    ValidateDateOfBirthService,
    DialogService,
    { provide: MAT_DATE_LOCALE, useValue: "fr" },
    {
      provide: MatDialogRef,
      useValue: {},
    },
  ],
})
export class CustomerZoneModule {}
