import { UserService } from "&app/@core/services/user-service";
import { PATH_QUOTES, TranslationService } from "&app/@core/utils";
import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { CustomerShareService } from "&app/@shares";
// import { LEADS_LIST } from "&app/@shares/fakeData/leadsList";
import { CustomerInfos, UserModule } from "&app/@shares/models/user-modules";
import {
  CustomerDetails,
  SouscriberType,
} from "&app/agent-modules/models/AgentPoliciesDS";
import { LeadsModels } from "&app/agent-modules/models/LeadsDS";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LeadsserviceService } from "&app/agent-modules/services/leadsservice.service";
import { Component, Inject, OnDestroy, OnInit } from "@angular/core";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";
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
  suscriberSelected: CustomerInfos;
  souscriberType = SouscriberType;

  constructor(
    private leadsservice: LeadsserviceService,
    private userService: UserService,
    private router: Router,
    private customerService: CustomerServiceService,
    private customerShareService: CustomerShareService,
    public dialogRef: MatDialogRef<QuoteCreatingConditionsDialogComponent>,
    private translationService: TranslationService,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    translateCalendar(this._locale, this._adapter);
  }

  ngOnInit() {
    this.translationService.handleTranslation();
    this.userInfos = this.userService.getUserInfos();
    this.getCustomerList();
    this.getLeadsByStore();
  }

  onChange(event: { value: string }) {
    this.isLead = event.value === this.souscriberType.LEAD;
    this.isSelected = false;
    this.customerShareService.souscriberTypeSelected = event.value;
  }

  handleSelected(dataSelected: { value: DataSelected }) {
    this.customerService.isLeadSelected = this.isLead;
    if (this.isLead) {
      this.suscriberSelected = {
        firstName: dataSelected.value?.firstName,
        lastName: dataSelected.value?.lastName,
        phoneNumber: dataSelected.value?.phoneNumber,
        emailID: dataSelected.value?.emailID,
        dateofBirth: dataSelected.value?.dob,
        gender: dataSelected.value.sex,
      };
    } else {
      this.suscriberSelected = {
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
    this.dialogRef.close();

    this.customerShareService.setCustomer(this.suscriberSelected);

    this.dialogRef.close();
  }

  getLeadsByStore() {
    this.leadsservice
      .getLeadsByStore()
      .pipe(takeUntil(this.unsubscribe))
      .subscribe(async (data) => {
        this.leadDetailslist = data;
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
    this.router.navigate([PATH_QUOTES.getQuote]);
    this.dialogRef.close();
  }

  trackByList(index: number) {
    return index;
  }

  ngOnDestroy() {
    this.unsubscribe.next(null);
    this.unsubscribe.complete();
  }
}
