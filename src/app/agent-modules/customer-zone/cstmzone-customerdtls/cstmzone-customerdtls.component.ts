import { HttpClient } from '@angular/common/http';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CstmzoneCustomerdtlsAddcustComponent } from '../cstmzone-customerdtls-addcust/cstmzone-customerdtls-addcust.component';

import { Router } from '@angular/router';
import { RepresentativeAgentDto } from 'src/app/Model/authModelDS';
import { CstmzoneCstmqueriesCrtqueryComponent } from '../cstmzone-cstmqueries-crtquery/cstmzone-cstmqueries-crtquery.component';
import { FormBuilder, FormControl } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { Table } from 'primeng/table';
import { CstmzoneCustomerdtlsViewpopupComponent } from '../cstmzone-customerdtls-viewpopup/cstmzone-customerdtls-viewpopup.component';
import {
  CustomerDetails,
  GetCustomersReq,
} from '&app/agent-modules/models/AgentPoliciesDS';
import { CustomerServiceService } from '&app/agent-modules/services/customer-service.service';
import { Subject, take, takeUntil } from 'rxjs';

@Component({
  selector: 'app-cstmzone-customerdtls',
  templateUrl: './cstmzone-customerdtls.component.html',
  styleUrls: ['./cstmzone-customerdtls.component.scss'],
  providers: [MessageService],
})
export class CstmzoneCustomerdtlsComponent implements OnInit, OnDestroy {
  customerdetails: CustomerDetails[] = [];
  customernewdetails: CustomerDetails[] = [];
  getcustomersreq: GetCustomersReq = {
    agentEmail: '',
    customerDiapazonId: '',
  };
  loading: boolean = true;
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

  datavisibilty: boolean = false;
  searchinput: string = '';

  myFormCustomerSrch = this.formBuilder.group({
    searchFormControl: new FormControl(''),
  });

  private unsubscribe: Subject<any> = new Subject<any>();

  constructor(
    private dialog: MatDialog,
    http: HttpClient,
    private CustomerService: CustomerServiceService,
    private router: Router,
    private formBuilder: FormBuilder,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.agentDtls = JSON.parse(sessionStorage.getItem('agentdetails') || '');
    this.getcustomersreq.agentEmail = this.agentDtls.email;
    this.getCustomer();
  }

  getCustomer() {
    // this.customernewdetails = [
    //   {
    //     birthdate: '1997-02-20',
    //     email: 'Amy@Elsner.com',
    //     firstname: 'Amy',
    //     gender: 'M',
    //     idDiapazon: '01',
    //     lastname: 'Elsner',
    //     phone: '0586574891',
    //     creation: '2023-10-22',
    //   },
    //   {
    //     birthdate: '1997-10-25',
    //     email: 'plotou@gmail.com',
    //     firstname: 'Plotou',
    //     gender: 'M',
    //     idDiapazon: '02',
    //     lastname: 'Mabri',
    //     phone: '088657457812',
    //     creation: '2023-09-22',
    //   },
    //   {
    //     birthdate: '2020-10-25',
    //     email: 'yao@gmail.com',
    //     firstname:'yao',
    //     gender: 'M',
    //     idDiapazon: '03',
    //     lastname: 'Brice',
    //     phone: '0586574891',
    //     creation: '2023-09-22',
    //   },
    // ];

    this.CustomerService.CustomerList(this.getcustomersreq)
      .pipe(take(1), takeUntil(this.unsubscribe))
      .subscribe(async (data) => {
        //   this.customerdetails = data;
        //   this.customerdetails = this.customerdetails.sort((x) => {
        //     return x.creation;
        //   });
        //   // this.customerdetails = this.customerdetails.reverse();
      });
  }

  onQuote(email: string, birthdate: string) {
    let dob: string;
    dob = birthdate;
    sessionStorage.setItem('getquotecustomeremail', email);
    this.CustomerService.setnavigatio('czone');
    this.CustomerService.setDob(dob);
    this.router.navigate(['Quotes/GetQuote']);
  }

  onAddCustmr() {
    this.dialog.open(CstmzoneCustomerdtlsAddcustComponent);
  }

  fnInputSerach(value: any, chkshowall: boolean, dt1: Table) {
    this.searchinput = value;
    if (value.length > 0) {
      this.datavisibilty = true;
      if (this.customerdetails.length == 0) {
        this.agentDtls = JSON.parse(
          sessionStorage.getItem('agentdetails') || ''
        );
        this.getcustomersreq.agentEmail = this.agentDtls.email;
        this.CustomerService.CustomerList(this.getcustomersreq).subscribe(
          async (data) => {
            this.customerdetails = data;
            // this.customernewdetails = this.customerdetails;
          }
        );
      } else {
        // this.customernewdetails = this.customerdetails;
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

  showTopCenter(severity: string = 'info', summary: string, detail: string) {
    this.messageService.add({
      key: 'tc',
      severity: 'success',
      summary: summary,
      detail: detail,
      life: 1000,
    });
  }

  onQuery(
    firstname: string,
    lastname: string,
    phone: string,
    email: string,
    idDiapazon: string
  ) {
    sessionStorage.setItem('getquotecustomerfstname', firstname);
    sessionStorage.setItem('getquotecustomerlastname', lastname);

    sessionStorage.setItem('getquotecustomerphone', phone);
    sessionStorage.setItem('getquotecustomeremail', email);

    sessionStorage.setItem('getquotecustomeridDiapazon', idDiapazon);

    this.dialog.open(CstmzoneCstmqueriesCrtqueryComponent);
  }

  visibility: boolean;

  fnCheckShowall(d: boolean, table: Table) {
    if (d) {
      table.reset();
      this.visibility = d;
      // this.customernewdetails = this.customerdetails;
      let succssmesage = this.customernewdetails.length + ' Records Found ';
      this.showTopCenter('success', 'Success', succssmesage);
    } else {
      this.visibility = d;
      // this.customernewdetails = [];
    }
    this.datavisibilty = d;
  }

  btnView(id: string) {
    this.CustomerService.setId(id);
    this.CustomerService.setCustomerList(this.customernewdetails);
    this.dialog.open(CstmzoneCustomerdtlsViewpopupComponent);
  }

  ngOnDestroy() {
    this.unsubscribe.next(null);
    this.unsubscribe.complete();
  }
}
