import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MessageService } from 'primeng/api';
import { Table } from 'primeng/table';
import { RepresentativeAgentDto } from 'src/app/Model/authModelDS';
import { LeadsAddleadComponent } from './leads-addlead/leads-addlead.component';
import {
  AddleadInfo,
  GetAllleadReq,
  GetAllleadResp,
  LeadsSatus,
} from '../models/LeadsDS';
import { LeadsserviceService } from '../services/leadsservice.service';
import { TranslationService, translationsStatus } from '&app/@core/utils';
import { LeadsUploadleadComponent } from './leads-uploadlead/leads-uploadlead.component';
import { LeadsViewleadComponent } from './leads-viewlead/leads-viewlead.component';
import { JwtService } from '&app/@core/services/jwt-service';
import { UserModels } from '&app/@shares';

@Component({
  selector: 'app-leads',
  templateUrl: './leads.component.html',
  styleUrls: ['./leads.component.scss'],
  providers: [MessageService],
})
export class LeadsComponent implements OnInit {
  datavisibilty: boolean = false;
  totalLeads: number;

  agentDtls: UserModels

  getAllleadReq: GetAllleadReq = {
    agentCode: '',
    agentEmailID: '',
  };
  searchinput: string = '';
  satus: LeadsSatus;

  getAllleadResp: GetAllleadResp;
  addleadInfo: AddleadInfo[] = [];
  leadsList: AddleadInfo[] = [];
  leadsAllnewList: AddleadInfo[] = [
    {
      leadID: '10',
      lastName: 'rolurty',
      firstName: 'boris',
      phoneNumber: '0156234510',
      emailID: 'delored@gmail.com',
      title: 'title',
      dOB: 'erofg',
      sex: 'M',
      languagePreference: '01230',
      dateforContact: '09-26-2023',
      timeforContact: '09-26-2023',
      status: 'Waiting',
      productInterested: 'solee',
      comments: 'de vlo des dses',
      profession: 'dev',
      companyName: 'Box',
      maritalStatus: 'no marie',
      numberChildrenCharge: '0',
      estimatedMonthlyBudget: '300000000',
      property: 'car',
      otherInsurer: 'housse',
      nameOtherInsurer: 'edroty',
      productOtherInsurer: 'delotiruoty',
      nextRenewal: 'selotrurit',
      productInterested1: '01245',
      productInterested2: '1200',
      productInterested3: '01fhdd',
      firstContactDate: '0487yy',
      lastRecallDate: '0456132387edsertuyi',
    },
  ];

  FGleads = this.formBuilder.group({
    searchFormControl: new FormControl(''),
  });

  constructor(
    private formBuilder: FormBuilder,
    private dialog: MatDialog,
    private leadsservice: LeadsserviceService,
    private messageService: MessageService,
    private jwtService:JwtService,
    private translationService: TranslationService,
  ) {}

  ngOnInit(): void {
    this.translationService.handleTranslation();
    this.jwtService.decodeToken(localStorage.getItem('accessToken')||'')
    this.getUserInfos();

    this.getAllleadReq.agentCode = this.agentDtls.codedp;
    this.getAllleadReq.agentEmailID = this.agentDtls.nameid;

    this.leadsservice.LeadsList(this.getAllleadReq).subscribe(async (data) => {
      this.getAllleadResp = data;
      this.leadsList = this.getAllleadResp.leadDetailslist;
    });
  }
  

  getUserInfos() {
    this.jwtService.getUserInfos().subscribe((userInfo) => {
      this.agentDtls = userInfo
    });
  }

  displayingStatus(status: string): string {
    const langage = localStorage.getItem('lang') || 'fr';
    return translationsStatus[langage][status] || '';
  }

  fnInputSerach(value: any, chkshowall: boolean, dt1: Table) {
    this.searchinput = value;
    if (value.length > 0) {
      this.datavisibilty = true;
      if (this.leadsList.length == 0) {
        this.agentDtls = JSON.parse(
          sessionStorage.getItem('agentdetails') || ''
        );
        this.getAllleadReq.agentCode = this.agentDtls.codedp;
        this.getAllleadReq.agentEmailID = this.agentDtls.nameid;
        this.leadsservice
          .LeadsList(this.getAllleadReq)
          .subscribe(async (data) => {
            this.getAllleadResp = data;
            if (this.getAllleadResp.apistatus) {
              this.leadsList = this.getAllleadResp.leadDetailslist;
              this.leadsAllnewList = this.leadsList;
              this.totalLeads = this.leadsList.length;
            }
          });
      } else {
        this.leadsAllnewList = this.leadsList;
      }
    } else if (value.length == 0) {
      this.datavisibilty = false;
    }
  }

  fnTableRecord(event: any, dt1: Table) {
    if (this.searchinput.length > 0) {
      let succssmesage = event.filteredValue.length + ' Records Found ';
      this.showTopCenter('success', 'Success', succssmesage); // count of displayed rows
    }
  }
  visibility: boolean;
  fnCheckShowall(d: boolean, table: Table) {
    if (d) {
      table.reset();
      this.visibility = d;
      table._sortField = 'leadID';
      table._sortOrder = -1;
      this.leadsList = this.getAllleadResp.leadDetailslist;
      this.leadsAllnewList = this.leadsList;

      let succssmesage = this.leadsAllnewList.length + ' Records Found ';
      this.showTopCenter('success', 'Success', succssmesage);
    } else {
      this.visibility = d;
      this.leadsAllnewList = [];
    }
    this.datavisibilty = d;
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

  btnAddLead() {
    let dialogRef = this.dialog.open(LeadsAddleadComponent);
    dialogRef.afterClosed().subscribe(() => {
      this.leadsservice
        .LeadsList(this.getAllleadReq)
        .subscribe(async (data) => {
          this.getAllleadResp = data;
          if (this.getAllleadResp.apistatus) {
            this.leadsList = this.getAllleadResp.leadDetailslist;
            // this.leadsAllnewList = this.leadsList;
            this.totalLeads = this.leadsList.length;
          }
        });
    });
  }

  btnUploaddLead() {
    this.dialog.open(LeadsUploadleadComponent, {
      width: '40%',
    });
  }

  fnView(leadID: any) {
    this.leadsservice.setAllLeadsData(this.getAllleadResp);
    this.leadsservice.setLeadID(leadID);
    let dialogRef = this.dialog.open(LeadsViewleadComponent);

    dialogRef.afterClosed().subscribe(() => {
      this.leadsservice
        .LeadsList(this.getAllleadReq)
        .subscribe(async (data) => {
          this.getAllleadResp = data;
          if (this.getAllleadResp.apistatus) {
            this.leadsList = this.getAllleadResp.leadDetailslist;
            this.leadsAllnewList = this.leadsList;
          }
        });
    });
  }
}
