import { FormattedDateService } from "&app/@core/services/get-formatted-date.service";
import { UserService } from "&app/@core/services/user-service";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { getDateFormatString } from "&app/@core/utils/format-date";
import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { UserModule } from "&app/@shares";
import { CstmzoneCustomerdtlsAddcustComponent } from "&app/agent-modules/customer-zone/cstmzone-customerdtls-addcust/cstmzone-customerdtls-addcust.component";

import { LeadsModels } from "&app/agent-modules/models";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LeadsserviceService } from "&app/agent-modules/services/leadsservice.service";
import { DatePipe } from "@angular/common";
import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-edit-lead-to-customer",
  templateUrl: "./edit-lead-to-customer.component.html",
  styleUrls: ["./edit-lead-to-customer.component.scss"],
  providers: [DatePipe],
})
export class EditLeadToCustomerComponent implements OnInit {
  newCustomerForm: FormGroup;
  lead: LeadsModels;
  currentUser: UserModule;
  getDateFormatString = getDateFormatString;
  constructor(
    private formBuilder: FormBuilder,
    private leadService: LeadsserviceService,
    public validateDateOfBirthService: ValidateDateOfBirthService,
    private customerService: CustomerServiceService,
    public dialogRef: MatDialogRef<unknown>,
    private datepipe: DatePipe,
    private userService: UserService,
    private formattedDateService: FormattedDateService,
    @Inject(MAT_DIALOG_DATA) public data: { email: string },
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    translateCalendar(this._locale, this._adapter);
  }

  ngOnInit(): void {
    this.currentUser = this.userService.getUserInfos();
    this.handleForm();
    this.getLeadByEmail();
  }

  getLeadByEmail() {
    this.leadService.getLeadByEmail(this.data.email).subscribe((data) => {
      this.lead = data;
      this.handleDefaultFormsValue();
    });
  }

  handleDefaultFormsValue() {
    const dateofBirth = this.dateFormat(this.lead?.dob);

    this.newCustomerForm.patchValue({
      firstname: this.lead?.firstName ?? "",
      lastname: this.lead?.lastName ?? "",
      birthdate: dateofBirth ?? "",
      phone: this.lead?.phoneNumber ?? "",
      email: this.lead?.emailID ?? "",
      matrimonialstatus: this.lead?.maritalStatus ?? "",
      gender: this.lead?.sex ?? "",
      agentCode: this.currentUser.codedp ?? "",
      profession: this.lead?.productInterested ?? "",
      employer: "",
      rib: "",
    });
  }

  dateFormat(dobString: string) {
    let formattedDate = "";
    if (dobString) {
      const parts = dobString.split("-");
      if (parts.length === 3) {
        formattedDate = `${parts[2]}-${parts[1]}-${parts[0]}`;
      } else {
        console.error("Invalid date string format:", dobString);
      }
    } else {
      console.error("Date string is null or undefined");
    }
    return formattedDate;
  }

  handleSubmitForm() {
    const formValue = this.newCustomerForm.value;

    this.customerService.postCustomer(formValue).subscribe({
      next: () => {
        this.dialogRef.close(CstmzoneCustomerdtlsAddcustComponent);
      },
      error: () => {},
    });
  }

  onCancel() {
    this.dialogRef.close(CstmzoneCustomerdtlsAddcustComponent);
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

  handleForm() {
    this.newCustomerForm = this.formBuilder.group({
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
    });
  }
}
