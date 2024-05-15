import { DatePipe } from "@angular/common";
import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { MessageService } from "primeng/api";
import { CstmzoneCstmqueriesCrtqueryComponent } from "../cstmzone-cstmqueries-crtquery/cstmzone-cstmqueries-crtquery.component";
import { CstmzoneCstmqueriesViewComponent } from "../cstmzone-cstmqueries-view/cstmzone-cstmqueries-view.component";
import {
  QueriesDetails,
  QueriesListParam,
  QueriesDetailsRep,
} from "&app/agent-modules/models/InfoServiceDS";
import { InfoserviceServiceService } from "&app/agent-modules/services/infoservice-service.service";
import { QueryServiceService } from "&app/agent-modules/services/query-service.service";
import { UserModule } from "&app/@shares";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { translateCalendar } from "&app/@core/utils/translate-calendar";

@Component({
  selector: "app-cstmzone-cstmqueries",
  templateUrl: "./cstmzone-cstmqueries.component.html",
  styleUrls: ["./cstmzone-cstmqueries.component.scss"],
  providers: [MessageService],
})
export class CstmzoneCstmqueriesComponent implements OnInit {
  maxDate: Date;
  hideRequired = false;
  agentDtls: UserModule;
  queriesDetails: QueriesDetails[] = [];
  searchqueriesDetails: QueriesDetails[] = [];
  queriesListParam: QueriesListParam = {
    date: "",
  };
  queriesDetailsRep: QueriesDetailsRep;
  myFormCustomerQueries = this.formBuilder.group({
    searchFormControl: new FormControl(""),
    dateFormControl: new FormControl(""),
  });

  constructor(
    private dialog: MatDialog,
    private formBuilder: FormBuilder,
    private datepipe: DatePipe,
    private infoservice: InfoserviceServiceService,
    private messageService: MessageService,
    private queryServiceService: QueryServiceService,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    translateCalendar(this._locale, this._adapter);
  }

  ngOnInit(): void {
    this.maxDate = new Date();
    this.maxDate.setDate(this.maxDate.getDate());
  }

  onCreateQuery() {
    this.dialog.open(CstmzoneCstmqueriesCrtqueryComponent);
  }

  onClickSearch() {
    const date: Date = this.myFormCustomerQueries.value.dateFormControl;
    this.queriesListParam.date =
      this.datepipe.transform(date, "yyyy-MM-dd") || "";

    this.infoservice
      .QueriesList(this.queriesListParam)
      .subscribe(async (data) => {
        this.queriesDetailsRep = data;
        this.queriesDetails = this.queriesDetailsRep.queriesDetailsList;
        this.searchqueriesDetails = this.queriesDetails;

        const succssmesage =
          this.searchqueriesDetails.length + " Records Found ";
        this.showTopCenter("success", "Success", succssmesage);

        this.queryServiceService.setQueryDetails(this.queriesDetailsRep);
      });
  }

  chkShowall(chkshowall: boolean) {
    if (chkshowall === true) {
      this.queriesListParam.date = "";
      this.infoservice
        .QueriesList(this.queriesListParam)
        .subscribe(async (data) => {
          this.queriesDetailsRep = data;

          this.queriesDetails = this.queriesDetailsRep.queriesDetailsList;
          this.searchqueriesDetails = [];
          this.searchqueriesDetails = this.queriesDetails;

          const succssmesage =
            this.searchqueriesDetails.length + " Records Found ";
          this.showTopCenter("success", "Success", succssmesage);
          this.queryServiceService.setQueryDetails(this.queriesDetailsRep);
        });
    } else if (chkshowall === false) {
      this.searchqueriesDetails = [];
    }
  }

  showTopCenter(severity = "success", summary: string, detail: string) {
    this.messageService.add({
      key: "tc",
      severity: severity,
      summary: summary,
      detail: detail,
      life: 1000,
    });
  }
  viewQuery(requestID: string) {
    this.dialog.open(CstmzoneCstmqueriesViewComponent, { width: "100%" });
    this.queryServiceService.setQueryDetails(this.queriesDetailsRep);
    this.queryServiceService.setReqId(requestID);
  }
}
