import { UserService } from "&app/@core/services/user-service";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { getDateFormatString } from "&app/@core/utils/format-date";
import { UserModule } from "&app/@shares";
import {
  Customer,
  CustomerDetails,
} from "&app/agent-modules/models/AgentPoliciesDS";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { DatePipe } from "@angular/common";
import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";

@Component({
  selector: "app-cstmzone-customerdtls-viewpopup",
  templateUrl: "./cstmzone-customerdtls-viewpopup.component.html",
  styleUrls: ["./cstmzone-customerdtls-viewpopup.component.scss"],
})
export class CstmzoneCustomerdtlsViewpopupComponent implements OnInit {
  hideRequired = true;
  customerlist: CustomerDetails[] = [];
  idDiapazon = "";
  isSubmitedLoading = false;
  viewCustomerForm: FormGroup;
  currentUser: UserModule;
  getDateFormatString = getDateFormatString;

  constructor(
    private CustomerService: CustomerServiceService,
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<unknown>,
    public datepipe: DatePipe,
    private userService: UserService,
    public validateDateOfBirthService: ValidateDateOfBirthService,
    @Inject(MAT_DIALOG_DATA) public customerData: Customer,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this.handleViewCustomerForm();
  }

  ngOnInit() {
    this.idDiapazon = this.CustomerService.getId();
    this.customerlist = this.CustomerService.getCustomerList();
    this.currentUser = this.userService.getUserInfos();
    this.handleInitialeValue();

    this._locale = "fr";
    this._adapter.setLocale(this._locale);
  }

  handleInitialeValue() {
    const matrimonialstatus =
      this.customerData.matrimonialstatus === "Célibataire"
        ? "Single"
        : this.customerData.matrimonialstatus === "Marié(e)"
          ? "Married"
          : this.customerData.matrimonialstatus === "Divorcé(e)"
            ? "Divorced"
            : this.customerData.matrimonialstatus;

    this.viewCustomerForm.patchValue({
      firstname: this.customerData.firstname ?? "",
      lastname: this.customerData.lastname ?? "",
      birthdate: this.customerData.birthdate ?? "",
      birthplace: this.customerData.birthplace ?? "",
      phone: this.customerData.phone ?? "",
      email: this.customerData.email ?? "",
      matrimonialstatus: matrimonialstatus,
      idCardType: this.customerData.idCardType ?? "",
      idNumber: this.customerData.idNumber ?? "",
      gender: this.customerData.gender ?? "",
      agentCode: this.currentUser.codedp,
      address: this.customerData.address ?? "",
      postalAddress: this.customerData.postalAddress ?? "",
      accountNumber: this.customerData.accountNumber ?? "",
      profession: this.customerData.profession ?? "",
      employer: this.customerData.employer ?? "",
      rib: this.customerData.rib ?? "",
      diapazonId: this.customerData.idDiapazon,
      idDiapazon: this.customerData.idDiapazon,
    });
  }

  onCancel() {
    this.dialogRef.close(false);
  }

  handleSubmit() {
    this.isSubmitedLoading = true;
    const newCustomerValue = this.viewCustomerForm.value;
    newCustomerValue.birthdate =
      this.datepipe.transform(newCustomerValue.birthdate, "yyyy-MM-dd") || "";
    const newData = {
      customerId: this.customerData.user.id,
      customerDetails: newCustomerValue,
    };
    this.CustomerService.updateCustomer(newData).subscribe({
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
    const field = this.viewCustomerForm.get("email");
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "email_required";
      } else if (field.errors?.["email"]) {
        return "emailvalide_warning";
      }
    }
    return;
  }

  handleViewCustomerForm() {
    this.viewCustomerForm = this.formBuilder.group({
      firstname: ["", Validators.required],
      lastname: ["", Validators.required],
      birthdate: ["", Validators.required],
      birthplace: ["", Validators.required],
      phone: ["", Validators.required],
      email: ["", [Validators.required, Validators.email]],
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
      diapazonId: [""],
      idDiapazon: [""],
    });
  }
}
