import { CommonToasterService } from "&app/@core/services/toaster/common-toaster.service";
import { UserService } from "&app/@core/services/user-service";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { PATH_CUSTOMER_ZONE } from "&app/@core/utils";
import { getDateFormatString } from "&app/@core/utils/format-date";
import { UserModule } from "&app/@shares";
import { Customer, CustomerDTO } from "&app/agent-modules/models";
import { CountryModel } from "&app/agent-modules/models/country.model";
import { ProductsItem } from "&app/agent-modules/models/products.model";
import { CountriesService } from "&app/agent-modules/services/countries.service";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
// import { EmailValidatorsService } from "&app/agent-modules/services/email-validators.service";
import { ProductsService } from "&app/agent-modules/services/products.service";
import { DatePipe } from "@angular/common";
import {
  AfterViewInit,
  Component,
  Inject,
  OnDestroy,
  TrackByFunction,
} from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { Router } from "@angular/router";

import { debounceTime, Subject, takeUntil } from "rxjs";

@Component({
  selector: "app-cstmzone-customerd-add",
  templateUrl: "./app-cstmzone-customerd-add.component.html",
  styleUrls: ["./app-cstmzone-customerd-add.component.scss"],
})
export class CustomerZoneCustomerAddComponent
  implements AfterViewInit, OnDestroy
{
  hideRequired = "true";
  newCustomerForm: FormGroup;
  unsubscribe = new Subject();
  productsList: ProductsItem[] = [];
  countries: CountryModel[];
  currentUser: UserModule;
  countrySelected = "";

  labelButton = "addd";

  countryLabel = "Pays";
  isSubmitedLoading = false;

  getDateFormatString = getDateFormatString;

  customer: Customer;

  constructor(
    private datepipe: DatePipe,
    private formBuilder: FormBuilder,
    private userService: UserService,
    private productsService: ProductsService,
    private countriesService: CountriesService,
    private customerService: CustomerServiceService,
    public validateDateOfBirthService: ValidateDateOfBirthService,
    // private emailValidatorsService: EmailValidatorsService,
    private customerServiceService: CustomerServiceService,
    private commonToasterService: CommonToasterService,

    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
    private router: Router,
  ) {
    this.handleForm();
    this.handledFormChange();
  }
  ngAfterViewInit() {
    this._locale = "fr";
    this._adapter.setLocale(this._locale);
    this.getProducts();
    this.getCounties();
    this.currentUser = this.userService.getUserInfos();

    this.newCustomerForm.patchValue({
      agentCode: this.currentUser.codedp,
    });

    this._locale = "fr";
    this._adapter.setLocale(this._locale);
  }

  handledFormChange() {
    const emailControl = this.newCustomerForm.get("email");

    emailControl.valueChanges.pipe(debounceTime(300)).subscribe((value) => {
      if (value !== "") {
        emailControl.setValidators([Validators.required, Validators.email]);
      } else {
        emailControl.clearValidators();
      }

      emailControl.updateValueAndValidity({ onlySelf: true });
    });
  }

  getProducts() {
    this.productsService
      .getProductsByStore()
      .pipe(takeUntil(this.unsubscribe))
      .subscribe((products) => {
        const { directProducts } = products;
        this.productsList = directProducts.saving;
      });
  }

  getCounties() {
    this.countriesService
      .getCountriesByStore()
      .pipe(takeUntil(this.unsubscribe))
      .subscribe((countries) => {
        this.countries = countries;
      });
  }

  handleTranslationToCountryCode(isoCode: string) {
    const countryCode: string = isoCode.slice(0, -1);
    return countryCode.toLowerCase();
  }

  dropdownCountrySelectedItem(event: { value: { iso3: string } }) {
    this.countrySelected = event.value.iso3;
  }

  handleCountryTrackBy: TrackByFunction<CountryModel> = (_, country) =>
    country.iso3;

  productsTrackBy: TrackByFunction<string> = (_, product) => product;

  onCancel() {
    this.router.navigate([PATH_CUSTOMER_ZONE.list]);
  }

  handleSubmitForm() {
    const newCustomerValue = this.newCustomerForm.value;
    this.isSubmitedLoading = true;
    newCustomerValue.birthdate =
      this.datepipe.transform(newCustomerValue.birthdate, "yyyy-MM-dd") || "";

    newCustomerValue.accountNumber = newCustomerValue.accountNumber ?? "0";

    if (newCustomerValue.email !== "") {
      this.checkCustomerEmailValidators(newCustomerValue);
    } else {
      this.handleCreateCustomer(newCustomerValue);
    }
  }

  checkCustomerEmailValidators(formValue: CustomerDTO): void {
    this.customerServiceService
      .uniqueCustomerEmailValidators(formValue.email)
      .subscribe({
        next: (res: any) => {
          if (res.status) {
            this.handleclaimRequestErrors();
            this.isSubmitedLoading = false;
          } else {
            this.handleCreateCustomer(formValue);
          }
        },
      });
  }

  handleclaimRequestErrors() {
    this.commonToasterService.showToast({
      messageKey: "customer_create_email_exist",
      title: "Information ! ",
      type: "warning",
    });
  }

  handleCreateCustomer(formValue: CustomerDTO) {
    this.customerService.postCustomer(formValue).subscribe({
      next: () => {
        this.isSubmitedLoading = false;
        this.onCancel();
      },
      error: () => {
        this.isSubmitedLoading = false;
      },
    });
  }

  get emailErrors() {
    const field = this.newCustomerForm.get("email");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "email_required";
      } else if (field.errors?.["email"]) {
        return "emailvalide_warning";
      } else if (field.errors["uniqueEmail"]) {
        return "email_in_use";
      } else if (field.errors["backend"]) {
        return field.errors["backend"];
      }
    }
    return undefined;
  }

  get phoneNoFormControlErrors() {
    const field = this.newCustomerForm?.get("phone");
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      } else if (field.errors?.["pattern"]) {
        return "allow_only_number_warning";
      } else if (field.errors?.["minlength"]) {
        return "phone_number_warning";
      }
    }
    return undefined;
  }

  handleForm() {
    this.newCustomerForm = this.formBuilder.group({
      firstname: ["", Validators.required],
      lastname: ["", Validators.required],
      birthdate: ["", Validators.required],
      birthplace: ["", Validators.required],
      phone: [
        "",
        [
          Validators.required,
          Validators.pattern("^[0-9]*$"),
          Validators.minLength(10),
          Validators.maxLength(10),
        ],
      ],
      email: [
        "",
        // {
        //   validators: [Validators.required, Validators.email],
        //   asyncValidators: [
        //     this.emailValidatorsService.customerEmailValidators.bind(
        //       this.emailValidatorsService,
        //     ),
        //   ],
        //   updateOn: "blur",
        // },
      ],
      matrimonialstatus: ["", Validators.required],
      idCardType: ["", Validators.required],
      idNumber: ["", Validators.required],
      gender: ["", Validators.required],
      address: [""],
      postalAddress: [""],
      accountNumber: [0],
      agentCode: [""],
      profession: [""],
      employer: [""],
      rib: [""],
    });
  }

  ngOnDestroy() {
    this.unsubscribe.next(null);
    this.unsubscribe.complete();
  }
}
