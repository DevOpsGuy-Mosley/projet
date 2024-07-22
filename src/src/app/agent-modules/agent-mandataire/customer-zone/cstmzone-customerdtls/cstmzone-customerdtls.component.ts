import { Component, OnDestroy, OnInit } from "@angular/core";
import { MatDialog, MatDialogRef } from "@angular/material/dialog";
import { CstmzoneCustomerdtlsAddcustComponent } from "../cstmzone-customerdtls-addcust/cstmzone-customerdtls-addcust.component";

import { Router } from "@angular/router";
import { CstmzoneCstmqueriesCrtqueryComponent } from "../cstmzone-cstmqueries-crtquery/cstmzone-cstmqueries-crtquery.component";
import { FormBuilder, FormControl } from "@angular/forms";
import { MessageService } from "primeng/api";

import { CustomerDetails } from "&app/agent-modules/models/AgentPoliciesDS";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { Subject, take, takeUntil } from "rxjs";
import {
  CustomerShareService,
  QuotecustomerquryData,
  UserModule,
} from "&app/@shares";
import { UserService } from "&app/@core/services/user-service";
import { CountriesService } from "&app/agent-modules/services/countries.service";
import { CountryModel } from "&app/agent-modules/models/country.model";
import { CustomerTransferComponent } from "../customer-transfer/customer-transfer.component";
import { DatePipe } from "@angular/common";
import { PATH_QUOTES } from "&app/@core/utils";
import { CstmzoneCustomerdtlsViewpopupComponent } from "../cstmzone-customerdtls-viewpopup/cstmzone-customerdtls-viewpopup.component";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import {
  CUSTOMER_COLUNMS,
  CUSTOMER_FILTER_FIELDS,
  CUSTOMER_CLICKABLE_FIELDS,
  CUSTOMER_SORT_FIELD,
} from "&app/@shares/constants/customer";
import { changeDateSeparator } from "&app/@core/utils/format-date";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";

interface QueyFormsInitValue {
  firstname: string;
  lastname: string;
  phone: string;
  email: string;
  idDiapazon: string;
}

@Component({
  selector: "app-cstmzone-customerdtls",
  templateUrl: "./cstmzone-customerdtls.component.html",
  styleUrls: ["./cstmzone-customerdtls.component.scss"],
  providers: [MessageService],
})
export class CstmzoneCustomerdtlsComponent implements OnInit, OnDestroy {
  customerdetails: CustomerDetails[] = [];
  customernewdetails: CustomerDetails[] = [];

  loading = false;
  agentDtls: UserModule;

  datavisibilty = false;
  searchinput = "";
  isChecked = true;

  myFormCustomerSrch = this.formBuilder.group({
    searchFormControl: new FormControl(""),
  });

  colunms = CUSTOMER_COLUNMS;
  filterFields = CUSTOMER_FILTER_FIELDS;
  clickableFields = CUSTOMER_CLICKABLE_FIELDS;
  sortField = CUSTOMER_SORT_FIELD;

  countries: CountryModel[];

  private unsubscribe: Subject<unknown> = new Subject<unknown>();

  constructor(
    private dialog: MatDialog,
    private CustomerService: CustomerServiceService,
    private router: Router,
    private formBuilder: FormBuilder,
    private messageService: MessageService,
    private userService: UserService,
    private countriesService: CountriesService,
    private customerShareService: CustomerShareService,
    private basicLoaderService: BasicLoaderService,
    private datepipe: DatePipe,
    private _dialogService: DialogService,
  ) {}

  ngOnInit() {
    this.agentDtls = this.userService.getUserInfos();
    this.getCustomer();
    this.getCountries();
  }

  getCustomer() {
    this.loading = true;
    this.basicLoaderService.handleBundleLoading(true);
    this.CustomerService.getCustomers()
      .pipe(take(3), takeUntil(this.unsubscribe))
      .subscribe({
        next: (data) => {
          this.basicLoaderService.handleBundleLoading(false);
          this.customerdetails = data;
          this.customernewdetails = this.customerdetails;
          this.loading = false;
        },
        error: () => {
          this.basicLoaderService.handleBundleLoading(false);
          this.loading = false;
        },
      });
  }

  getCustomersByStore() {
    this.loading = true;
    this.CustomerService.getCustomersByStore()
      .pipe(take(3), takeUntil(this.unsubscribe))
      .subscribe({
        next: (data) => {
          this.customerdetails = data;
          this.customernewdetails = this.customerdetails;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
        },
      });
  }

  getCountries() {
    this.countriesService
      .getCountriesByStore()
      .pipe(takeUntil(this.unsubscribe))
      .subscribe((countries) => {
        this.countries = countries;
      });
  }

  handleFieldClick(customerDetailsSelected: {
    item: CustomerDetails;
    field: string;
  }) {
    if (customerDetailsSelected.field === "get_quot") {
      this.onQuote(customerDetailsSelected.item);
    } else if (customerDetailsSelected.field === "qry") {
      this.onQuery(customerDetailsSelected.item);
    } else if (customerDetailsSelected.field === "cnsltr") {
      this.onEditeCustomer(customerDetailsSelected.item);
    } else if (customerDetailsSelected.field === "transfer") {
      this.handleTransfar(customerDetailsSelected.item);
    }
  }

  onQuote(customer: CustomerDetails) {
    const birthDate = customer?.birthdate ?? "";
    const dateofBirth = changeDateSeparator(
      birthDate,
      this.datepipe,
      "yyyy-MM-dd",
    );

    const customerData = {
      firstName: customer.firstname,
      lastName: customer.lastname,
      phoneNumber: customer.phone,
      emailID: customer.email,
      dateofBirth: dateofBirth ?? "",
      gender: customer.gender,
    };

    this.customerShareService.setCustomer(customerData);
    this.CustomerService.setnavigatio("czone");
    this.CustomerService.setDob(dateofBirth as string);
    this.router.navigate([PATH_QUOTES.getQuote]);
  }

  private onQuery(quotecustomerquryData: QuotecustomerquryData) {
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

  private async showQueryForms(
    quotecustomerquryData: QuotecustomerquryData,
  ): Promise<void> {
    const data = {
      firstname: quotecustomerquryData.firstname,
      lastname: quotecustomerquryData.lastname,
      phone: quotecustomerquryData.phone,
      email: quotecustomerquryData.email,
      idDiapazon: quotecustomerquryData.idDiapazon,
    };
    const dialogRef = this._dialogService.showDialog<QueyFormsInitValue, any>(
      CstmzoneCstmqueriesCrtqueryComponent,
      data as any,
    );
    const result = await dialogRef.afterClosed().toPromise();
    console.log(result);
  }

  onEditeCustomer(customerData?: CustomerDetails) {
    let dialogRef: MatDialogRef<unknown>;
    if (customerData?.idDiapazon) {
      dialogRef = this.dialog.open(CstmzoneCustomerdtlsViewpopupComponent, {
        data: customerData,
      });
    } else {
      dialogRef = this.dialog.open(CstmzoneCustomerdtlsAddcustComponent);
    }

    dialogRef.afterClosed().subscribe((isUpdateData) => {
      if (isUpdateData) {
        this.getCustomer();
      }
    });
  }

  handleTransfar(customer: CustomerDetails) {
    const dialogRef = this.dialog.open(CustomerTransferComponent, {
      data: customer,
      width: "35%",
    });

    dialogRef.afterClosed().subscribe(() => {
      this.getCustomer();
    });
  }

  fnCheckShowall(checked: boolean) {
    if (checked) {
      this.getCustomersByStore();
    } else {
      this.customernewdetails = [];
    }
    this.datavisibilty = checked;
  }

  fnInputSerach(isSearch: boolean) {
    if (isSearch) {
      this.datavisibilty = true;
      if (this.customerdetails.length === 0) {
        this.getCustomersByStore();
      } else {
        this.customernewdetails = this.customerdetails;
      }
    }
  }

  onClickInputSerach() {
    this.isChecked = false;
  }

  showTopCenter(severity = "success", summary: string, detail: string) {
    this.messageService.add({
      key: "tc",
      severity: severity,
      summary: summary,
      detail: detail,
      life: 1000,
    });
  }

  ngOnDestroy() {
    this.unsubscribe.next(null);
    this.unsubscribe.complete();
  }
}
