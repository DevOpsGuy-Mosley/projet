import { UserService } from '&app/@core/services/user-service';
import { TranslationService } from '&app/@core/utils';
import { CUSTOMER, CustomerShareService } from '&app/@shares';
import { LEADS_LIST } from '&app/@shares/fakeData/leadsList';
import { CustomerInfos, UserModels } from '&app/@shares/models/user-modules';
import { CustomerDetails } from '&app/agent-modules/models/AgentPoliciesDS';
import { LeadsModels } from '&app/agent-modules/models/LeadsDS';
import { CustomerServiceService } from '&app/agent-modules/services/customer-service.service';
import { LeadsserviceService } from '&app/agent-modules/services/leadsservice.service';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-quote-creating-conditions-dialog',
  templateUrl: './quote-creating-conditions-dialog.component.html',
  styleUrls: ['./quote-creating-conditions-dialog.component.scss'],
})

export class QuoteCreatingConditionsDialogComponent
  implements OnInit, OnDestroy
{
  isLead: boolean = false;
  userInfos: UserModels;
  isSelected: boolean = false;
  leadDetailslist: LeadsModels[] =LEADS_LIST;
  customerList: CustomerDetails[] = CUSTOMER ;
  unsubscribe = new Subject();
  customerSelected: CustomerInfos;

  constructor(
    private leadsservice: LeadsserviceService,
    private userService: UserService,
    private router:Router,
    private customerService: CustomerServiceService,
    private customerShareService: CustomerShareService,
    public dialogRef: MatDialogRef<QuoteCreatingConditionsDialogComponent>,
    private translationService: TranslationService
  ) {}

  ngOnInit(): void {
    this.translationService.handleTranslation();
    this.userInfos = this.userService.getUserInfos();
    this.getCustomerList();
    this.getLeadsList();
  }

  onChange(event: { value: string }) {
    this.isLead = event.value === 'LEAD';
    this.isSelected = false
  }

  handleSelected(dataSelected: any) {
    this.customerSelected = {
      firstName: dataSelected.value?.firstname?? dataSelected.value?.firstName,
      lastName: dataSelected.value?.lastname?? dataSelected.value?.lastName,
      phoneNumber: dataSelected.value?.phone?? dataSelected.value?.phoneNumber,
      emailID: dataSelected.value?.email?? dataSelected.value?.emailID,
    };

    this.isSelected = dataSelected.value?.email? !!dataSelected.value?.email: !!dataSelected.value?.emailID;
  }

  onValidate() {
    this.customerShareService.setCustomer(this.customerSelected);
    this.dialogRef.close();
  }

  getLeadsList() {
    const leadParams = {
      agentCode: this.userInfos.codedp,
      agentEmailID: this.userInfos.nameid,
    };

    this.leadsservice
      .LeadsList(leadParams)
      .pipe(takeUntil(this.unsubscribe))
      .subscribe(async (data) => {
        this.leadDetailslist = data.leadDetailslist;
      });
  }

  getCustomerList() {
    const customersreq = {
      agentEmail: this.userInfos.nameid,
      customerDiapazonId: '',
    };

    this.customerService
      .CustomerList(customersreq)
      .pipe(takeUntil(this.unsubscribe))
      .subscribe(async (data) => {
        this.customerList = data;
      });
  }

  onDialogClose(){
    this.dialogRef.close();
    this.router.navigate(['Quotes/GetQuote']);
  }

  trackByList(index: number) {
    return index;
  }

  ngOnDestroy() {
    this.unsubscribe.next(null);
    this.unsubscribe.complete();
  }
}
