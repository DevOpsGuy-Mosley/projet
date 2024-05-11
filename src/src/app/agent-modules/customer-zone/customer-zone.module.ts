import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { CustomerZoneRoutingModule } from "./customer-zone-routing.module";
import { CstmzoneCstmchngreqComponent } from "./cstmzone-cstmchngreq/cstmzone-cstmchngreq.component";
import { CstmzoneCstmpayatagentOtpComponent } from "./cstmzone-cstmpayatagent-otp/cstmzone-cstmpayatagent-otp.component";
import { CstmzoneCstmpayatagentSuccessmsgComponent } from "./cstmzone-cstmpayatagent-successmsg/cstmzone-cstmpayatagent-successmsg.component";
import { CstmzoneCstmpayatagentComponent } from "./cstmzone-cstmpayatagent/cstmzone-cstmpayatagent.component";
import { CstmzoneCstmqueriesCrtqueryComponent } from "./cstmzone-cstmqueries-crtquery/cstmzone-cstmqueries-crtquery.component";
import { CstmzoneCstmqueriesViewComponent } from "./cstmzone-cstmqueries-view/cstmzone-cstmqueries-view.component";
import { CstmzoneCstmqueriesVieweditComponent } from "./cstmzone-cstmqueries-viewedit/cstmzone-cstmqueries-viewedit.component";
import { CstmzoneCstmqueriesComponent } from "./cstmzone-cstmqueries/cstmzone-cstmqueries.component";
import { CstmzoneCustomerdtlsAddcustComponent } from "./cstmzone-customerdtls-addcust/cstmzone-customerdtls-addcust.component";
import { CstmzoneCustomerdtlsComponent } from "./cstmzone-customerdtls/cstmzone-customerdtls.component";
import { CstmzoneCstmgendocComponent } from "./cstmzone-cstmgendoc/cstmzone-cstmgendoc.component";
import { CstmzoneCustomerdtlsViewpopupComponent } from "./cstmzone-customerdtls-viewpopup/cstmzone-customerdtls-viewpopup.component";
import { CustomMaterialModule } from "&app/@shares/modules/custom-material-ui.module";
import { HttpClient, HttpClientModule } from "@angular/common/http";
import { ReactiveFormsModule } from "@angular/forms";
import { TranslateLoader, TranslateModule } from "@ngx-translate/core";
import { HttpLoaderFactory, TranslationService } from "&app/@core/utils";
import { MatTableModule } from "@angular/material/table";
import { TableModule } from "primeng/table";
import { RouterModule } from "@angular/router";
import { CustomerZoneComponent } from "./customer-zone.component";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { CustomerTransferComponent } from "./customer-transfer/customer-transfer.component";
import { MatAutocompleteModule } from "@angular/material/autocomplete";
import { MAT_DATE_LOCALE } from "@angular/material/core";

@NgModule({
  declarations: [
    CstmzoneCustomerdtlsComponent,
    CstmzoneCstmqueriesComponent,
    CstmzoneCstmchngreqComponent,
    CstmzoneCstmqueriesCrtqueryComponent,
    CstmzoneCstmqueriesVieweditComponent,
    CstmzoneCstmpayatagentComponent,
    CstmzoneCstmpayatagentOtpComponent,
    CstmzoneCstmpayatagentSuccessmsgComponent,
    CstmzoneCustomerdtlsAddcustComponent,
    CstmzoneCstmqueriesViewComponent,
    CstmzoneCustomerdtlsViewpopupComponent,
    CstmzoneCstmgendocComponent,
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
    { provide: MAT_DATE_LOCALE, useValue: "fr" },
  ],
})
export class CustomerZoneModule {}
