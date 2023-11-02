import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CstmzoneCustomerdtlsAddcustComponent } from '../cstmzone-customerdtls-addcust/cstmzone-customerdtls-addcust.component';

import { Router } from '@angular/router';
import { CstmzoneCstmqueriesCrtqueryComponent } from '../cstmzone-cstmqueries-crtquery/cstmzone-cstmqueries-crtquery.component';
import { FormBuilder, FormControl } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { Table } from 'primeng/table';
import { CstmzoneCustomerdtlsViewpopupComponent } from '../cstmzone-customerdtls-viewpopup/cstmzone-customerdtls-viewpopup.component';
import {
  CustomerDetails,
} from '&app/agent-modules/models/AgentPoliciesDS';
import { CustomerServiceService } from '&app/agent-modules/services/customer-service.service';
import { Subject, take, takeUntil } from 'rxjs';
import { CUSTOMER, CustomerShareService, QuotecustomerquryData, UserModule } from '&app/@shares';
import { UserService } from '&app/@core/services/user-service';
import { CountriesService } from '&app/agent-modules/services/countries.service';
import { CountryModel } from '&app/agent-modules/models/country.model';
import { CustomerTransferComponent } from '../customer-transfer/customer-transfer.component';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-cstmzone-customerdtls',
  templateUrl: './cstmzone-customerdtls.component.html',
  styleUrls: ['./cstmzone-customerdtls.component.scss'],
  providers: [MessageService],
})
export class CstmzoneCustomerdtlsComponent implements OnInit, OnDestroy {
  customerdetails: CustomerDetails[] = [];
  customernewdetails: CustomerDetails[] = CUSTOMER;

  loading: boolean = true;
  agentDtls: UserModule;

  datavisibilty: boolean = false;
  searchinput: string = '';
  visibility: boolean;

  myFormCustomerSrch = this.formBuilder.group({
    searchFormControl: new FormControl(''),
  });

  private unsubscribe: Subject<any> = new Subject<any>();
  countries:CountryModel[];

  constructor(
    private dialog: MatDialog,
    private CustomerService: CustomerServiceService,
    private router: Router,
    private formBuilder: FormBuilder,
    private messageService: MessageService,
    private userService: UserService,
    private countriesService: CountriesService,
    private customerShareService: CustomerShareService,
    private datepipe: DatePipe,
  ) {}

  ngOnInit() {
    this.agentDtls = this.userService.getUserInfos()
    this.getCustomer();
    this.getCountries();
  }

  getCustomer() {
    this.CustomerService.getCustomers()
      .pipe(take(1),
       takeUntil(this.unsubscribe))
      .subscribe(async (data) => {
        this.customerdetails = data;
        this.customerdetails = this.customerdetails.sort((x) => {
          return x.creation;
        });
        this.customerdetails = this.customerdetails.reverse();
        this.customernewdetails = this.customerdetails
      });
  }

  getCountries() {
    this.countriesService
      .getCountriesByStore()
      .pipe(
        takeUntil(this.unsubscribe),
        )
      .subscribe((countries) => {
        this.countries = countries
      });
  }

  onQuote(customer:CustomerDetails) {
  const birthDate = customer?.birthdate?? "";
  const dob = this.datepipe.transform(
    birthDate,
    'yyyy-MM-dd'
  );
           
    const customerData = {
      firstName:customer.firstname,
      lastName:customer.lastname,
      phoneNumber: customer.phone,
      emailID: customer.email,
    };

    this.customerShareService.setCustomer(customerData);
    this.CustomerService.setnavigatio('czone');
    this.CustomerService.setDob(dob!);
    this.router.navigate(['Quotes/GetQuote']);
  }

  onEditeCustomer(customerData?:CustomerDetails) {
    if(customerData?.idDiapazon){
      this.dialog.open(CstmzoneCustomerdtlsAddcustComponent,{data:customerData})
    }else{
      this.dialog.open(CstmzoneCustomerdtlsAddcustComponent);
    }
   
  }

  fnInputSerach(value: any, chkshowall: boolean, dt1: Table) {
    this.searchinput = value;
    if (value.length > 0) {
      this.datavisibilty = true;
      if (this.customerdetails.length === 0) {
        this.CustomerService.getCustomersByStore().subscribe(
          async (data) => {
            this.customerdetails = data;
            this.customernewdetails = this.customerdetails;
          }
        );
      } else {
        this.customernewdetails = this.customerdetails;
      }
    } else if (value.length === 0) {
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

  onQuery(quotecustomerquryData: QuotecustomerquryData) {
    this.dialog.open(CstmzoneCstmqueriesCrtqueryComponent, {
      data: {
        firstname: quotecustomerquryData.firstname,
        lastname: quotecustomerquryData.lastname,
        phone: quotecustomerquryData.phone,
        email: quotecustomerquryData.email,
        idDiapazon: quotecustomerquryData.idDiapazon,
      },
    });
  }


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

  handleTransfar(idDiapazon:string){
    this.dialog.open(CustomerTransferComponent,{width:"35%"});
  }

  ngOnDestroy() {
    this.unsubscribe.next(null);
    this.unsubscribe.complete();
  }
}
