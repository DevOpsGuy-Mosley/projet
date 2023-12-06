import { UserService } from "&app/@core/services/user-service";
import { TranslationService } from "&app/@core/utils";
import { CUSTOMER, CustomerShareService } from "&app/@shares";
import { LEADS_LIST } from "&app/@shares/fakeData/leadsList";
import { CustomerInfos, UserModule } from "&app/@shares/models/user-modules";
import { CustomerDetails } from "&app/agent-modules/models/AgentPoliciesDS";
import { LeadsModels } from "&app/agent-modules/models/LeadsDS";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LeadsserviceService } from "&app/agent-modules/services/leadsservice.service";
import { Component, OnDestroy, OnInit } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";
import { Router } from "@angular/router";
import { Subject, takeUntil } from "rxjs";

interface DataSelected {
  firstname: string;
  lastname: string;
  phone: string;
  email: string;
  birthdate: string;
  emailID: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  dob: string;
}

@Component({
  selector: "app-quote-creating-conditions-dialog",
  templateUrl: "./quote-creating-conditions-dialog.component.html",
  styleUrls: ["./quote-creating-conditions-dialog.component.scss"],
})
export class QuoteCreatingConditionsDialogComponent
  implements OnInit, OnDestroy
{
  isLead = false;
  userInfos: UserModule;
  isSelected = false;
  leadDetailslist: LeadsModels[] = LEADS_LIST;
  customerList: CustomerDetails[] = CUSTOMER;
  unsubscribe = new Subject();
  customerSelected: CustomerInfos;

  constructor(
    private leadsservice: LeadsserviceService,
    private userService: UserService,
    private router: Router,
    private customerService: CustomerServiceService,
    private customerShareService: CustomerShareService,
    public dialogRef: MatDialogRef<QuoteCreatingConditionsDialogComponent>,
    private translationService: TranslationService
  ) {}

  ngOnInit() {
    this.translationService.handleTranslation();
    this.userInfos = this.userService.getUserInfos();
    this.getCustomerList();
    this.getLeads();
  }

  onChange(event: { value: string }) {
    this.isLead = event.value === "LEAD";
    this.isSelected = false;
  }

  handleSelected(dataSelected: { value: DataSelected }) {
    this.customerSelected = {
      firstName: dataSelected.value?.firstname ?? dataSelected.value?.firstName,
      lastName: dataSelected.value?.lastname ?? dataSelected.value?.lastName,
      phoneNumber: dataSelected.value?.phone ?? dataSelected.value?.phoneNumber,
      emailID: dataSelected.value?.email ?? dataSelected.value?.emailID,
      dateofBirth: dataSelected.value?.birthdate ?? dataSelected.value?.dob,
    };

    this.isSelected = dataSelected.value?.email
      ? !!dataSelected.value?.email
      : !!dataSelected.value?.emailID;
  }

  onValidate() {
    this.customerShareService.setCustomer(this.customerSelected);
    this.dialogRef.close();
  }

  getLeads() {
    this.leadsservice
      .getAllLeads()
      .pipe(takeUntil(this.unsubscribe))
      .subscribe(async (data) => {
        this.leadDetailslist = data.leadDetailslist;
      });
  }

  getCustomerList() {
    this.customerService
      .getCustomersByStore()
      .pipe(takeUntil(this.unsubscribe))
      .subscribe(async (data) => {
        this.customerList = data;
      });
  }

  onDialogClose() {
    this.dialogRef.close();
    this.router.navigate(["Quotes/GetQuote"]);
  }

  trackByList(index: number) {
    return index;
  }

  ngOnDestroy() {
    this.unsubscribe.next(null);
    this.unsubscribe.complete();
  }
}
