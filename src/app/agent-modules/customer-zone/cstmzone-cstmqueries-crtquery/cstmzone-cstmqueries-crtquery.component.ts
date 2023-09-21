import { CustomerDetails } from '&app/agent-modules/models/AgentPoliciesDS';
import {
  SubmitQueryReq,
  SubmitaQueryResp,
  SLAMasterCategoryType,
} from '&app/agent-modules/models/QueryDS';
import { QueryServiceService } from '&app/agent-modules/services/query-service.service';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { MessageService } from 'primeng/api';
import { RepresentativeAgentDto } from 'src/app/Model/authModelDS';

@Component({
  selector: 'app-cstmzone-cstmqueries-crtquery',
  templateUrl: './cstmzone-cstmqueries-crtquery.component.html',
  styleUrls: ['./cstmzone-cstmqueries-crtquery.component.scss'],
  providers: [MessageService],
})
export class CstmzoneCstmqueriesCrtqueryComponent implements OnInit {
  submitdisable: boolean = false;

  searchInput = new FormControl('', [Validators.required]);
  myFormCreateNewQuery = this.formBuilder.group({
    queryTypFormControl: new FormControl('', [Validators.required]),
    firstNameFormControl: new FormControl('', [Validators.required]),
    lastNameFormControl: new FormControl('', [Validators.required]),
    phNoFormControl: new FormControl('', [Validators.required]),
    emailFormControl: new FormControl('', [Validators.required]),
    policyNoFormContol: new FormControl('', [Validators.required]),
    queryFormContol: new FormControl('', [Validators.required]),
  });

  customerdetails: CustomerDetails[] = [];
  customerDetails: CustomerDetails = {
    birthdate: '',
    email: '',
    firstname: '',
    gender: '',
    idDiapazon: '',
    lastname: '',
    phone: '',
    creation: '',
  };
  customernewdetails: CustomerDetails[] = [];

  agentDtls: RepresentativeAgentDto = {
    id: 0,
    codedp: '',
    nameagent: '',
    phone: '',
    email: '',
    typeAgent: '',
    active: false,
    nomPS: '',
    codeAgency: '',
  };
  submitQueryReq: SubmitQueryReq = {
    customerEmail: '',
    agentEmail: '',
    agentId: '',
    customerQuery: '',
    queriesType: 0,
    sLACategory: 0,
  };
  submitaQueryResp: SubmitaQueryResp;
  hideRequired: boolean = true;
  constructor(
    public dialogRef: MatDialogRef<any>,
    private formBuilder: FormBuilder,
    private queryService: QueryServiceService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.myFormCreateNewQuery.patchValue({
      firstNameFormControl:
        sessionStorage.getItem('getquotecustomerfstname') || '',
      lastNameFormControl:
        sessionStorage.getItem('getquotecustomerlastname') || '',
      phNoFormControl: sessionStorage.getItem('getquotecustomerphone') || '',
      emailFormControl: sessionStorage.getItem('getquotecustomeremail') || '',

      policyNoFormContol:
        sessionStorage.getItem('getquotecustomeridDiapazon') || '',
    });
  }

  onCancel() {
    this.dialogRef.close(CstmzoneCstmqueriesCrtqueryComponent);
  }

  async onSubmit() {
    this.submitdisable = true;
    this.agentDtls = JSON.parse(sessionStorage.getItem('agentdetails') || '');
    this.submitQueryReq.agentEmail = this.agentDtls.email;
    this.submitQueryReq.agentId = this.agentDtls.codedp;
    this.submitQueryReq.customerEmail =
      sessionStorage.getItem('getquotecustomeremail') || '';
    this.submitQueryReq.customerQuery =
      this.myFormCreateNewQuery.value.queryFormContol;
    this.submitQueryReq.sLACategory = SLAMasterCategoryType.Information;

    console.log(JSON.stringify(this.submitQueryReq));

    // if(this.myFormCreateNewQuery.valid){
    (await this.queryService.SubmitQuery(this.submitQueryReq)).subscribe(
      async (data) => {
        this.submitaQueryResp = data;
        console.log(this.submitaQueryResp);
        if (this.submitaQueryResp.apiStatus) {
          this.showTopCenter(
            'success',
            'Success',
            'Query Submitted Successfully'
          );
          this.dialogRef.close(CstmzoneCstmqueriesCrtqueryComponent);
        }
      }
    );

    // }
  }

  showTopCenter(severity: string = 'info', summary: string, detail: string) {
    this.messageService.add({
      key: 'tc',
      severity: 'success',
      summary: summary,
      detail: detail,
      life: 5000,
    });
  }
  clear() {
    this.messageService.clear();
  }
}
