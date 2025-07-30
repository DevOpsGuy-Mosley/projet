import { UserService } from "&app/@core/services/user-service";
import { PATH_QUOTES, TranslationService } from "&app/@core/utils";
import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { CustomerShareService } from "&app/@shares";

import { CustomerInfos, UserModule } from "&app/@shares/models/user-modules";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import {
  CustomerDetails,
  SouscriberType,
} from "&app/agent-modules/models/AgentPoliciesDS";
import { LeadsModels } from "&app/agent-modules/models/LeadsDS";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LeadsserviceService } from "&app/agent-modules/services/leadsservice.service";
import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  Inject,
  OnDestroy,
  OnInit,
} from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { MatDialogRef } from "@angular/material/dialog";
import { Router } from "@angular/router";
import { map, Observable, startWith, Subject, takeUntil } from "rxjs";

@Component({
  selector: "app-quote-creating-conditions-dialog",
  templateUrl: "./quote-creating-conditions-dialog.component.html",
  styleUrls: ["./quote-creating-conditions-dialog.component.scss"],
})
export class QuoteCreatingConditionsDialogComponent
  implements OnInit, OnDestroy, AfterViewInit
{
  isLead: boolean;
  userInfos: UserModule;
  isSelected = false;
  leadDetailslist: LeadsModels[] = [];
  customerList: CustomerDetails[] = [];
  unsubscribe = new Subject();
  suscriberSelected: CustomerInfos;
  souscriberType = SouscriberType;

  customerSelecteForms: FormGroup;

  filteredLeadsOptions: Observable<LeadsModels[]>;
  filteredCustomerOptions: Observable<CustomerDetails[]>;

  constructor(
    private fb: FormBuilder,
    private leadsservice: LeadsserviceService,
    private userService: UserService,
    private router: Router,
    private customerService: CustomerServiceService,
    private customerShareService: CustomerShareService,
    public dialogRef: MatDialogRef<QuoteCreatingConditionsDialogComponent>,
    private translationService: TranslationService,
    private cdr: ChangeDetectorRef,
    private basicLoaderService: BasicLoaderService,

    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    translateCalendar(this._locale, this._adapter);
  }

  ngOnInit() {
    this.handleForm();
    this.translationService.handleTranslation();
    this.userInfos = this.userService.getUserInfos();
    this.getCustomerList();
    this.getLeadsByStore();
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.isLead = false;
      this.cdr.detectChanges();
    }, 0);
  }

  onChange(event: { value: string }) {
    this.isLead = event.value === this.souscriberType.LEAD;
    this.customerSelecteForms.reset();

    this.isSelected = false;
    this.customerShareService.souscriberTypeSelected = event.value;
  }

  onValidate() {
    this.customerService.isLeadSelected = this.isLead;
    if (this.isLead) {
      const selectedValue = this.customerSelecteForms?.get("customer").value;

      const leadSelected = this.leadDetailslist.find(
        (value) => value.emailID.toString() === selectedValue.toString(),
      );

      this.suscriberSelected = {
        firstName: leadSelected?.firstName,
        lastName: leadSelected?.lastName,
        phoneNumber: leadSelected?.phoneNumber,
        emailID: leadSelected?.emailID,
        dateofBirth: leadSelected?.dob,
        gender: leadSelected.sex,
      };
    } else {
      const selectedValue = this.customerSelecteForms?.get("customer").value;

      const customerSelected = this.customerList.find(
        (value) => value.email.toString() === selectedValue.toString(),
      );

      this.suscriberSelected = {
        firstName: customerSelected?.firstname,
        lastName: customerSelected?.lastname,
        phoneNumber: customerSelected?.phone,
        emailID: customerSelected?.email,
        dateofBirth: customerSelected?.birthdate as string,
        gender: customerSelected?.gender,
      };
    }

    this.isSelected = !!this.suscriberSelected?.emailID;

    this.customerShareService.setCustomer(this.suscriberSelected);
  }

  getLeadsByStore() {
    this.leadsservice
      .getLeadsByStore()
      .pipe(takeUntil(this.unsubscribe))
      .subscribe(async (data) => {
        this.leadDetailslist = data;
        this.handleLeadsAutocompletion();
      });
  }

  handleLeadsAutocompletion() {
    this.filteredLeadsOptions = this.customerSelecteForms
      ?.get("customer")
      .valueChanges.pipe(
        startWith(""),
        map((value) => this._filter(value || "")),
      );
  }

  private _filter(value: string): LeadsModels[] {
    const filterValue = value.toLowerCase();
    return this.leadDetailslist.filter(
      (option) =>
        option.firstName.toLowerCase().includes(filterValue) ||
        option.lastName.toLowerCase().includes(filterValue) ||
        option.emailID.toLowerCase().includes(filterValue),
    );
  }

  getCustomerList() {
    this.basicLoaderService.handleBundleLoading(true);
    this.customerService
      .getCustomersByStore()
      .pipe(takeUntil(this.unsubscribe))
      .subscribe({
        next: async (data) => {
          this.customerList = data;

          console.log("Customer List: ", this.customerList);
          this.handleCustomerAutocompletion();

          this.basicLoaderService.handleBundleLoading(false);
        },
        error: (err) => {
          // Optionally log error
          console.error("Failed to fetch customer list", err);
          this.basicLoaderService.handleBundleLoading(false);
        },
      });
  }

  handleCustomerAutocompletion() {
    this.filteredCustomerOptions = this.customerSelecteForms
      ?.get("customer")
      .valueChanges.pipe(
        startWith(""),
        map((value) => this._filterCustomer(value || "")),
      );
  }

  private _filterCustomer(value: string): CustomerDetails[] {
    const filterValue = value.toLowerCase();
    return this.customerList.filter(
      (option) =>
        option.firstname.toLowerCase().includes(filterValue) ||
        option.lastname.toLowerCase().includes(filterValue) ||
        option.email.toLowerCase().includes(filterValue),
    );
  }

  onDialogClose() {
    this.router.navigate([PATH_QUOTES.getQuote]);
    this.dialogRef.close(false);
  }

  trackByList(index: number) {
    return index;
  }

  ngOnDestroy() {
    this.unsubscribe.next(null);
    this.unsubscribe.complete();
  }

  handleForm() {
    this.customerSelecteForms = this.fb.group({
      customer: ["", Validators.required],
    });
  }
}
