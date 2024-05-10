import { Component, OnDestroy, OnInit } from "@angular/core";
import { MatDialog, MatDialogRef } from "@angular/material/dialog";
import { CstmzoneCustomerdtlsAddcustComponent } from "../cstmzone-customerdtls-addcust/cstmzone-customerdtls-addcust.component";

import { Router } from "@angular/router";
import { CstmzoneCstmqueriesCrtqueryComponent } from "../cstmzone-cstmqueries-crtquery/cstmzone-cstmqueries-crtquery.component";
import { FormBuilder, FormControl } from "@angular/forms";
import { MessageService } from "primeng/api";
import { Table } from "primeng/table";
import {
  Customer,
  CustomerDetails,
} from "&app/agent-modules/models/AgentPoliciesDS";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { Subject, take, takeUntil } from "rxjs";
import {
  // CUSTOMER,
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
  visibility: boolean;

  myFormCustomerSrch = this.formBuilder.group({
    searchFormControl: new FormControl(""),
  });

  private unsubscribe: Subject<unknown> = new Subject<unknown>();
  countries: CountryModel[];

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
      .pipe(take(2), takeUntil(this.unsubscribe))
      .subscribe({
        next: (data) => {
          this.basicLoaderService.handleBundleLoading(false);
          this.customerdetails = data;
          this.customerdetails = this.customerdetails.sort((x) => {
            return Number(x.creation);
          });
          this.customerdetails = this.customerdetails.reverse();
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
      .pipe(take(2), takeUntil(this.unsubscribe))
      .subscribe({
        next: (data) => {
          this.customerdetails = data;
          this.customerdetails = this.customerdetails.sort((x) => {
            return Number(x.creation);
          });
          this.customerdetails = this.customerdetails.reverse();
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

  onQuote(customer: CustomerDetails) {
    const birthDate = customer?.birthdate ?? "";
    const dateofBirth = this.datepipe.transform(birthDate, "yyyy-MM-dd");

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

  fnInputSerach(value: string) {
    this.searchinput = value;
    if (value.length > 0) {
      this.loading = true;
      this.datavisibilty = true;
      if (this.customerdetails.length === 0) {
        this.getCustomersByStore();
      } else {
        this.customernewdetails = this.customerdetails;
      }
    } else if (value.length === 0) {
      this.datavisibilty = false;
      this.loading = false;
    }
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
      const succssmesage = this.customernewdetails.length + " Records Found ";
      this.showTopCenter("success", "Success", succssmesage);
    } else {
      this.visibility = d;
    }
    this.datavisibilty = d;
  }

  handleTransfar(customer: Customer) {
    const dialogRef = this.dialog.open(CustomerTransferComponent, {
      data: customer,
      width: "35%",
    });

    dialogRef.afterClosed().subscribe(() => {
      this.getCustomer();
    });
  }

  ngOnDestroy() {
    this.unsubscribe.next(null);
    this.unsubscribe.complete();
  }
}
