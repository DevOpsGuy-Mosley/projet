import { JwtService } from '&app/@core/services/jwt-service';
import { QuotecustomerquryData, UserModels } from '&app/@shares';
import { CustomerDetails } from '&app/agent-modules/models/AgentPoliciesDS';
import {
  SubmitQueryReq,
  SubmitaQueryResp,
  SLAMasterCategoryType,
} from '&app/agent-modules/models/QueryDS';
import { QueryServiceService } from '&app/agent-modules/services/query-service.service';
import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CookieService } from 'ngx-cookie-service';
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
    birthdate: new Date(),
    email: '',
    firstname: '',
    gender: '',
    idDiapazon: '',
    lastname: '',
    phone: '',
    creation: '',
  };
  customernewdetails: CustomerDetails[] = [];

  agentDtls: UserModels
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
    private messageService: MessageService,
    private jwtService: JwtService,
    private cookieService: CookieService,
    @Inject(MAT_DIALOG_DATA) public data:QuotecustomerquryData
  ) {}

  ngOnInit(): void {
    this.agentDtls = JSON.parse(this.cookieService.get('CURRENT_USER'))
    this.myFormCreateNewQuery.patchValue({
      firstNameFormControl:this.data.firstname??'',
      lastNameFormControl:this.data.lastname?? '',
      phNoFormControl:this.data.phone?? '',
      emailFormControl: this.data.email?? '',
      policyNoFormContol:this.data.idDiapazon??  '',
    });
  }


  onCancel() {
    this.dialogRef.close(CstmzoneCstmqueriesCrtqueryComponent);
  }

  async onSubmit() {
    this.submitdisable = true;
    this.submitQueryReq.agentEmail = this.agentDtls?.nameid;
    this.submitQueryReq.agentId = this.agentDtls.codedp;
    this.submitQueryReq.customerEmail =
      sessionStorage.getItem('getquotecustomeremail') || '';
    this.submitQueryReq.customerQuery =
      this.myFormCreateNewQuery.value.queryFormContol;
    this.submitQueryReq.sLACategory = SLAMasterCategoryType.Information;

    (await this.queryService.SubmitQuery(this.submitQueryReq)).subscribe(
      async (data) => {
        this.submitaQueryResp = data;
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
