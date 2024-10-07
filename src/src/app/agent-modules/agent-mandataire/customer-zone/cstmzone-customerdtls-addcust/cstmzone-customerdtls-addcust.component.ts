import { UserService } from "&app/@core/services/user-service";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import {
  dateFormatSlashTodash,
  getDateFormatString,
} from "&app/@core/utils/format-date";
import { UserModule } from "&app/@shares";
import {
  Customer,
  CustomerDTO,
  CustomerUpdateDTO,
} from "&app/agent-modules/models";
import { CountryModel } from "&app/agent-modules/models/country.model";
import { ProductsItem } from "&app/agent-modules/models/products.model";
import { CountriesService } from "&app/agent-modules/services/countries.service";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { EmailValidatorsService } from "&app/agent-modules/services/email-validators.service";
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
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";

import { Subject, takeUntil } from "rxjs";

@Component({
  selector: "app-cstmzone-customerdtls-addcust",
  templateUrl: "./cstmzone-customerdtls-addcust.component.html",
  styleUrls: ["./cstmzone-customerdtls-addcust.component.scss"],
})
export class CstmzoneCustomerdtlsAddcustComponent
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

  constructor(
    private datepipe: DatePipe,
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<unknown>,
    private userService: UserService,
    private productsService: ProductsService,
    private countriesService: CountriesService,
    private customerService: CustomerServiceService,
    public validateDateOfBirthService: ValidateDateOfBirthService,
    @Inject(MAT_DIALOG_DATA)
    public customerData: { component: unknown; data: Customer },
    private emailValidatorsService: EmailValidatorsService,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this.handleForm();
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

    if (this.customerData?.data?.idDiapazon) {
      this.labelButton = "btn_validate";
      this.handleInitialeValue();
    }

    this._locale = "fr";
    this._adapter.setLocale(this._locale);
  }

  handleInitialeValue() {
    const formatToStandartDateValue = dateFormatSlashTodash(
      this.customerData?.data.birthdate,
      this.datepipe,
    );

    const matrimonialstatus =
      this.customerData.data.matrimonialstatus === "Célibataire"
        ? "Single"
        : this.customerData.data.matrimonialstatus === "Marié(e)"
        ? "Married"
        : this.customerData.data.matrimonialstatus === "Divorcé(e)"
        ? "Divorced"
        : this.customerData.data.matrimonialstatus;

    this.newCustomerForm.patchValue({
      firstname: this.customerData?.data.firstname ?? "",
      lastname: this.customerData?.data.lastname ?? "",
      birthdate: formatToStandartDateValue ?? "",
      birthplace: this.customerData?.data.birthplace ?? "",
      phone: this.customerData?.data.phone ?? "",
      email: this.customerData?.data.email ?? "",
      matrimonialstatus: matrimonialstatus ?? "",
      idCardType: this.customerData?.data.idCardType ?? "",
      idNumber: this.customerData?.data.idNumber ?? "",
      gender: this.customerData?.data.gender ?? "",
      agentCode: this.currentUser.codedp,
      address: this.customerData?.data.address ?? "",
      postalAddress: this.customerData?.data.postalAddress ?? "",
      accountNumber: this.customerData?.data.accountNumber ?? "",
      profession: this.customerData?.data.profession ?? "",
      employer: this.customerData?.data.employer ?? "",
      rib: this.customerData?.data.rib ?? "",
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
    this.dialogRef.close(false);
  }

  handleSubmitForm() {
    const newCustomerValue = this.newCustomerForm.value;
    this.isSubmitedLoading = true;
    newCustomerValue.birthdate =
      this.datepipe.transform(newCustomerValue.birthdate, "yyyy-MM-dd") || "";

    newCustomerValue.accountNumber = newCustomerValue.accountNumber ?? "0";

    if (!this.customerData?.data?.idDiapazon) {
      this.handleCreateCustomer(newCustomerValue);
    } else if (this.customerData?.data?.idDiapazon) {
      this.handleUpdateCustomer(newCustomerValue);
    }
  }

  handleCreateCustomer(formValue: CustomerDTO) {
    this.customerService.postCustomer(formValue).subscribe({
      next: () => {
        this.isSubmitedLoading = false;
        this.dialogRef.close(true);
      },
      error: () => {
        this.isSubmitedLoading = false;
      },
    });
  }

  handleUpdateCustomer(formValue: CustomerUpdateDTO) {
    this.customerService.updateCustomer(formValue).subscribe({
      next: () => {
        this.isSubmitedLoading = false;
        this.dialogRef.close(true);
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
    return;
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
    return;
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
        {
          validators: [Validators.required, Validators.email],
          asyncValidators: [
            this.emailValidatorsService.customerEmailValidators.bind(
              this.emailValidatorsService,
            ),
          ],
          updateOn: "blur",
        },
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
