import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { CstmzoneCustomerdtlsAddcustComponent } from "&app/agent-modules/customer-zone/cstmzone-customerdtls-addcust/cstmzone-customerdtls-addcust.component";

import { LeadsModels } from "&app/agent-modules/models";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LeadsserviceService } from "&app/agent-modules/services/leadsservice.service";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-edit-lead-to-customer",
  templateUrl: "./edit-lead-to-customer.component.html",
  styleUrls: ["./edit-lead-to-customer.component.scss"],
})
export class EditLeadToCustomerComponent implements OnInit {
  newCustomerForm: FormGroup;
  lead: LeadsModels;
  constructor(
    private formBuilder: FormBuilder,
    private leadService: LeadsserviceService,
    public validateDateOfBirthService: ValidateDateOfBirthService,
    private customerService: CustomerServiceService,
    public dialogRef: MatDialogRef<unknown>,
  ) {}

  ngOnInit(): void {
    this.handleForm();
    this.getCustomerByEmail();
    this.handleDefaultFormsValue();
  }

  getCustomerByEmail() {
    this.leadService.getLeadByEmail("ange@gmail.com").subscribe((data) => {
      console.log("customer by email data", data);
      this.lead = data as LeadsModels;
    });
  }

  handleDefaultFormsValue() {
    this.newCustomerForm.patchValue({
      firstname: this.lead.firstName,
      lastname: this.lead.lastName,
      birthdate: this.lead.dob,
      phone: this.lead.phoneNumber,
      email: this.lead.emailID,
      matrimonialstatus: this.lead.maritalStatus,
      gender: this.lead.sex,
      agentCode: "",
      profession: this.lead.productInterested,
      employer: "",
      rib: "",
    });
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

  onCancel() {}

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
