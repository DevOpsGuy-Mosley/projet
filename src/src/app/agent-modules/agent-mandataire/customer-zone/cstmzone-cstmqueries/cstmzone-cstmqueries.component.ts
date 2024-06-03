import { DatePipe } from "@angular/common";
import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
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
import {
  CUSTOMER_QUERY_CLICKABLE_FIELDS,
  CUSTOMER_QUERY_COLUNMS,
  CUSTOMER_QUERY_FILTER_FIELDS,
  CUSTOMER_QUERY_SORT_FIELD,
} from "&app/@shares/constants/customer";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";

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

  colunms = CUSTOMER_QUERY_COLUNMS;
  filterFields = CUSTOMER_QUERY_FILTER_FIELDS;
  clickableFields = CUSTOMER_QUERY_CLICKABLE_FIELDS;
  sortField = CUSTOMER_QUERY_SORT_FIELD;

  constructor(
    private dialog: MatDialog,
    private formBuilder: FormBuilder,
    private datepipe: DatePipe,
    private infoservice: InfoserviceServiceService,
    private messageService: MessageService,
    private queryServiceService: QueryServiceService,
    private _dialogService: DialogService,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    translateCalendar(this._locale, this._adapter);
  }

  ngOnInit(): void {
    this.maxDate = new Date();
    this.maxDate.setDate(this.maxDate.getDate());

    const currentDate = new Date();
    this.myFormCustomerQueries.patchValue({
      dateFormControl: this.datepipe.transform(currentDate, "yyyy-MM-dd"),
    });

    this.getQueriesList();
  }

  onCreateQuery() {
    this.dialog.open(CstmzoneCstmqueriesCrtqueryComponent);
  }

  getQueriesList() {
    const date = this.myFormCustomerQueries.value.dateFormControl;
    this.queriesListParam.date =
      this.datepipe.transform(date, "yyyy-MM-dd") || "";

    this.infoservice
      .QueriesList(this.queriesListParam)
      .subscribe(async (data: QueriesDetailsRep) => {
        this.queriesDetailsRep = data;
        this.queriesDetails = this.queriesDetailsRep.queriesDetailsList;
        this.searchqueriesDetails = this.queriesDetails;

        this.queryServiceService.setQueryDetails(this.queriesDetailsRep);
      });
  }

  onClickSearch() {
    this.getQueriesList();
  }

<<<<<<< HEAD:src/src/app/agent-modules/agent-mandataire/customer-zone/cstmzone-cstmqueries/cstmzone-cstmqueries.component.ts
  chkShowall(checked: boolean) {
    if (checked) {
      this.getQueriesList();
    } else if (!checked) {
=======
  chkShowall(chkshowall: boolean) {
    if (chkshowall === true) {
      this.queriesListParam.date = "";
      this.infoservice
        .QueriesList(this.queriesListParam)
        .subscribe(async (data: QueriesDetailsRep) => {
          this.queriesDetailsRep = data;

          this.queriesDetails = this.queriesDetailsRep.queriesDetailsList;
          this.searchqueriesDetails = [];
          this.searchqueriesDetails = this.queriesDetails;
          this.queryServiceService.setQueryDetails(this.queriesDetailsRep);
        });
    } else if (chkshowall === false) {
>>>>>>> a1d6890c (refactor(update-to-15): updated angular 14 to 15):src/src/app/agent-modules/customer-zone/cstmzone-cstmqueries/cstmzone-cstmqueries.component.ts
      this.searchqueriesDetails = [];
    }
  }

  handleFieldClick(customerDetailsSelected: {
    item: QueriesDetails;
    field: string;
  }) {
    console.log("customerDetailsSelected", customerDetailsSelected);
    if (customerDetailsSelected.field === "view") {
      this.viewQuery(customerDetailsSelected.item.requestID);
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
    this._dialogService.showDialog(CstmzoneCstmqueriesViewComponent);
    this.queryServiceService.setQueryDetails(this.queriesDetailsRep);
    this.queryServiceService.setReqId(requestID);
  }
}
