import { UserService } from "&app/@core/services/user-service";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import {
  dateFormatSlashTodash,
  getDateFormatString,
} from "&app/@core/utils/format-date";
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
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";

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
  currentUser: UserModule = {
    active: "",
    nameagent: "",
    nameid: "",
    typeAgent: "",
    codedp: "",
    reseauPaiement: "",
    numeroPaiement: "",
  };
  getDateFormatString = getDateFormatString;

  customerDetails: Customer;

  constructor(
    private CustomerService: CustomerServiceService,
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<unknown>,
    public datepipe: DatePipe,
    private userService: UserService,
    public validateDateOfBirthService: ValidateDateOfBirthService,
    @Inject(MAT_DIALOG_DATA)
    public customerData: { component: unknown; data: Customer },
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
    this.getCustomerDetails();
    console.log("customerData", this.customerData.data);
  }

  getCustomerDetails() {
    const customerId = { customerId: this.customerData?.data?.user?.id };
    this.CustomerService.getCustomerDetails(customerId).subscribe(
      (customerDetails) => {
        console.log("customerDetails", customerDetails);
      },
    );
  }

  handleInitialeValue() {
    const formatToStandartDateValue = dateFormatSlashTodash(
      this.customerData?.data?.birthdate,
      this.datepipe,
    );

    const matrimonialstatus =
      this.customerData?.data?.matrimonialstatus === "Célibataire"
        ? "Single"
        : this.customerData?.data?.matrimonialstatus === "Marié(e)"
        ? "Married"
        : this.customerData?.data?.matrimonialstatus === "Divorcé(e)"
        ? "Divorced"
        : this.customerData?.data?.matrimonialstatus;

    this.viewCustomerForm.patchValue({
      firstname: this.customerData?.data?.firstname ?? "",
      lastname: this.customerData?.data?.lastname ?? "",
      birthdate: formatToStandartDateValue ?? "",
      birthplace: this.customerData?.data?.birthplace ?? "",
      phone: this.customerData?.data?.phone ?? "",
      email: this.customerData?.data?.email ?? "",
      matrimonialstatus: matrimonialstatus,
      idCardType: this.customerData?.data?.idCardType ?? "",
      idNumber: this.customerData?.data?.idNumber ?? "",
      gender: this.customerData?.data?.gender ?? "",
      agentCode: this.currentUser?.codedp,
      address: this.customerData?.data?.address ?? "",
      postalAddress: this.customerData?.data?.postalAddress ?? "",
      accountNumber: this.customerData?.data?.accountNumber ?? "",
      profession: this.customerData?.data?.profession ?? "",
      employer: this.customerData?.data?.employer ?? "",
      rib: this.customerData?.data?.rib ?? "",
      diapazonId: this.customerData?.data?.idDiapazon,
      idDiapazon: this.customerData?.data?.idDiapazon,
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

    newCustomerValue.accountNumber =
      newCustomerValue.accountNumber === "" ||
      newCustomerValue.accountNumber === null
        ? "0"
        : newCustomerValue.accountNumber;

    const newData = {
      customerId: this.customerData?.data?.user?.id,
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
