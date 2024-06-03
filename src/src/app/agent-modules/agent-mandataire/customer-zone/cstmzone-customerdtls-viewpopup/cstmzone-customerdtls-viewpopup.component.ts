import { UserService } from "&app/@core/services/user-service";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { TranslationService } from "&app/@core/utils";
import { getDateFormatString } from "&app/@core/utils/format-date";
import { UserModule } from "&app/@shares";
import {
  CustomerDetailsByIdDiapazonData,
  CustomerDetailsByIdDiapazonResp,
  CustomerUpdateDTO,
} from "&app/agent-modules/models";
import {
  Customer,
  CustomerDetails,
} from "&app/agent-modules/models/AgentPoliciesDS";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { DatePipe } from "@angular/common";
import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
<<<<<<< HEAD:src/src/app/agent-modules/agent-mandataire/customer-zone/cstmzone-customerdtls-viewpopup/cstmzone-customerdtls-viewpopup.component.ts
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { MessageService } from "primeng/api";
=======
import { MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA, MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";
>>>>>>> a1d6890c (refactor(update-to-15): updated angular 14 to 15):src/src/app/agent-modules/customer-zone/cstmzone-customerdtls-viewpopup/cstmzone-customerdtls-viewpopup.component.ts

@Component({
  selector: "app-cstmzone-customerdtls-viewpopup",
  templateUrl: "./cstmzone-customerdtls-viewpopup.component.html",
  styleUrls: ["./cstmzone-customerdtls-viewpopup.component.scss"],
  providers: [MessageService],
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

  customerDetailsByIdDiapazonData: CustomerDetailsByIdDiapazonData;

  constructor(
    private CustomerService: CustomerServiceService,
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<unknown>,
    public datepipe: DatePipe,
    private userService: UserService,
    public validateDateOfBirthService: ValidateDateOfBirthService,
    private messageService: MessageService,
    private translationService: TranslationService,
    @Inject(MAT_DIALOG_DATA)
    public customerData: { component: unknown; data: Customer },
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this.handleViewCustomerForm();
  }

  ngOnInit() {
    this.getCustomerDetailsByIdDiapazon();
    this.idDiapazon = this.CustomerService.getId();
    this.customerlist = this.CustomerService.getCustomerList();
    this.currentUser = this.userService.getUserInfos();

    this._locale = "fr";
    this._adapter.setLocale(this._locale);
  }

  getCustomerDetailsByIdDiapazon() {
    const idDiapazon = { diapazonId: this.customerData?.data.idDiapazon };
    this.CustomerService.getCustomerDetailsByIdDiapazon(idDiapazon).subscribe(
      (customerByIdDiapazon: CustomerDetailsByIdDiapazonResp) => {
        this.customerDetailsByIdDiapazonData = customerByIdDiapazon.data;
        this.handleInitialeValue();
      },
    );
  }

  handleInitialeValue() {
    const matrimonialstatus =
      this.customerDetailsByIdDiapazonData.matrimonialstatus === "Célibataire"
        ? "Single"
        : this.customerDetailsByIdDiapazonData.matrimonialstatus === "Marié(e)"
        ? "Married"
        : this.customerDetailsByIdDiapazonData.matrimonialstatus ===
          "Divorcé(e)"
        ? "Divorced"
        : this.customerDetailsByIdDiapazonData.matrimonialstatus;

    this.viewCustomerForm.patchValue({
      firstname: this.customerDetailsByIdDiapazonData?.firstname ?? "",
      lastname: this.customerDetailsByIdDiapazonData?.lastname ?? "",
      birthdate: this.customerDetailsByIdDiapazonData.birthdate ?? "",
      birthplace: this.customerDetailsByIdDiapazonData?.birthplace ?? "",
      phone: this.customerDetailsByIdDiapazonData?.phone ?? "",
      email: this.customerDetailsByIdDiapazonData?.email ?? "",
      matrimonialstatus: matrimonialstatus,
      idCardType: this.customerDetailsByIdDiapazonData?.idCardType ?? "",
      idNumber: this.customerDetailsByIdDiapazonData?.idNumber ?? "",
      gender: this.customerDetailsByIdDiapazonData?.gender ?? "",
      agentCode: this.currentUser?.codedp,
      address: this.customerData?.data?.address ?? "",
      postalAddress: this.customerData?.data?.postalAddress ?? "",
      accountNumber: this.customerDetailsByIdDiapazonData?.accountNumber ?? "",
      profession: this.customerData?.data?.profession ?? "",
      employer: this.customerData?.data?.employer ?? "",
      rib: this.customerData?.data?.rib ?? "",
      diapazonId: this.customerDetailsByIdDiapazonData?.idDiapazon,
      idDiapazon: this.customerDetailsByIdDiapazonData?.idDiapazon,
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

    const newData: CustomerUpdateDTO = {
      idDiapazon: Number(this.customerData?.data.idDiapazon),
      customerDetails: newCustomerValue,
    };

    this.CustomerService.updateCustomer(newData).subscribe({
      next: () => {
        this.isSubmitedLoading = false;
        this.dialogRef.close(true);
      },
      error: () => {
        this.isSubmitedLoading = false;
        this.translateErrorsMessage(
          "warn",
          "Avertissement",
          "update_Customer_warning",
        );
      },
    });
  }

  translateErrorsMessage(severity: string, summary: string, value: string) {
    this.translationService
      .handleTranslateMessage(value)
      .subscribe((detail) => {
        this.showTopCenter(severity, summary, detail);
      });
  }

  showTopCenter(severity = "info", summary: string, detail: string) {
    this.messageService.add({
      key: "tc",
      severity: severity,
      summary: summary,
      detail: detail,
      life: 3800,
    });
  }

  get emailErrors() {
    const field = this.viewCustomerForm.get("email");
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
