import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MessageService } from 'primeng/api';
import { RepresentativeAgentDto } from 'src/app/Model/authModelDS';
import { CstmzoneCstmqueriesCrtqueryComponent } from '../cstmzone-cstmqueries-crtquery/cstmzone-cstmqueries-crtquery.component';
import { CstmzoneCstmqueriesViewComponent } from '../cstmzone-cstmqueries-view/cstmzone-cstmqueries-view.component';
import {
  QueriesDetails,
  QueriesListParam,
  QueriesDetailsRep,
} from '&app/agent-modules/models/InfoServiceDS';
import { InfoserviceServiceService } from '&app/agent-modules/services/infoservice-service.service';
import { QueryServiceService } from '&app/agent-modules/services/query-service.service';
import { QUERISlIST } from '&app/@shares/fakeData/queriesList';
import { JwtService } from '&app/@core/services/jwt-service';
import { UserModels } from '&app/@shares';

@Component({
  selector: 'app-cstmzone-cstmqueries',
  templateUrl: './cstmzone-cstmqueries.component.html',
  styleUrls: ['./cstmzone-cstmqueries.component.scss'],
  providers: [MessageService],
})
export class CstmzoneCstmqueriesComponent implements OnInit {
  maxDate: Date;
  hideRequired: boolean = false;
  agentDtls: UserModels;
  queriesDetails: QueriesDetails[] = [];
  searchqueriesDetails: QueriesDetails[] = QUERISlIST;
  queriesListParam: QueriesListParam = {
    date: '',
  };
  queriesDetailsRep: QueriesDetailsRep;
  myFormCustomerQueries = this.formBuilder.group({
    searchFormControl: new FormControl(''),
    dateFormControl: new FormControl(''),
  });

  constructor(
    private dialog: MatDialog,
    private formBuilder: FormBuilder,
    private datepipe: DatePipe,
    private infoservice: InfoserviceServiceService,
    private messageService: MessageService,
    private queryServiceService: QueryServiceService,
    private jwtService: JwtService
  ) {}

  ngOnInit(): void {
    this.getUserInfos();
    this.maxDate = new Date();
    this.maxDate.setDate(this.maxDate.getDate());
  }

  getUserInfos() {
    this.jwtService.getUserInfos().subscribe((userInfo) => {
      this.agentDtls = userInfo;
    });
  }

  onCreateQuery() {
    this.dialog.open(CstmzoneCstmqueriesCrtqueryComponent);
  }

  onClickSearch(value: string) {
    let date: Date = this.myFormCustomerQueries.value.dateFormControl;
    this.queriesListParam.date =
      this.datepipe.transform(date, 'yyyy-MM-dd') || '';

    this.infoservice
      .QueriesList(this.queriesListParam)
      .subscribe(async (data) => {
        this.queriesDetailsRep = data;
        this.queriesDetails = this.queriesDetailsRep.queriesDetailsList;
        this.searchqueriesDetails = [];
        this.searchqueriesDetails = this.queriesDetails;

        let succssmesage = this.searchqueriesDetails.length + ' Records Found ';
        this.showTopCenter('success', 'Success', succssmesage);

        this.queryServiceService.setQueryDetails(this.queriesDetailsRep);
      });
  }
  chkShowall(chkshowall: any) {
    if (chkshowall == true) {
      this.queriesListParam.date = '';
      this.infoservice
        .QueriesList(this.queriesListParam)
        .subscribe(async (data) => {
          this.queriesDetailsRep = data;

          this.queriesDetails = this.queriesDetailsRep.queriesDetailsList;
          this.searchqueriesDetails = [];
          this.searchqueriesDetails = this.queriesDetails;

          let succssmesage =
            this.searchqueriesDetails.length + ' Records Found ';
          this.showTopCenter('success', 'Success', succssmesage);
          this.queryServiceService.setQueryDetails(this.queriesDetailsRep);
        });
    } else if (chkshowall == false) {
      this.searchqueriesDetails = [];
    }
  }

  showTopCenter(severity: string = 'info', summary: string, detail: string) {
    this.messageService.add({
      key: 'tc',
      severity: 'success',
      summary: summary,
      detail: detail,
      life: 1000,
    });
  }
  viewQuery(requestID: string) {
    this.dialog.open(CstmzoneCstmqueriesViewComponent, { width: '100%' });
    this.queryServiceService.setQueryDetails(this.queriesDetailsRep);
    this.queryServiceService.setReqId(requestID);
  }
}
