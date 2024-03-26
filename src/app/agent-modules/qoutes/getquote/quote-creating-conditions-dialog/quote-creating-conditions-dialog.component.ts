import { UserService } from "&app/@core/services/user-service";
import { PATH_QUOTES, TranslationService } from "&app/@core/utils";
import { CustomerShareService } from "&app/@shares";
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
  gender: string;
  sex?: string;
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
  leadDetailslist: LeadsModels[] = [];
  customerList: CustomerDetails[] = [];
  unsubscribe = new Subject();
  customerSelected: CustomerInfos;

  constructor(
    private leadsservice: LeadsserviceService,
    private userService: UserService,
    private router: Router,
    private customerService: CustomerServiceService,
    private customerShareService: CustomerShareService,
    public dialogRef: MatDialogRef<QuoteCreatingConditionsDialogComponent>,
    private translationService: TranslationService,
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
    if (this.isLead) {
      this.customerSelected = {
        firstName: dataSelected.value?.firstName,
        lastName: dataSelected.value?.lastName,
        phoneNumber: dataSelected.value?.phoneNumber,
        emailID: dataSelected.value?.emailID,
        dateofBirth: dataSelected.value?.dob,
        gender: dataSelected.value.sex,
      };
    } else {
      this.customerSelected = {
        firstName: dataSelected.value?.firstname,
        lastName: dataSelected.value?.lastname,
        phoneNumber: dataSelected.value?.phone,
        emailID: dataSelected.value?.email,
        dateofBirth: dataSelected.value?.birthdate,
        gender: dataSelected.value?.gender,
      };
    }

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
    this.router.navigate([PATH_QUOTES.getQuote]);
  }

  trackByList(index: number) {
    return index;
  }

  ngOnDestroy() {
    this.unsubscribe.next(null);
    this.unsubscribe.complete();
  }
}
