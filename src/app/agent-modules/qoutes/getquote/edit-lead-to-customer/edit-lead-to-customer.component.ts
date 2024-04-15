import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";

@Component({
  selector: "app-edit-lead-to-customer",
  templateUrl: "./edit-lead-to-customer.component.html",
  styleUrls: ["./edit-lead-to-customer.component.scss"],
})
export class EditLeadToCustomerComponent implements OnInit {
  newCustomerForm: FormGroup;
  constructor(
    private formBuilder: FormBuilder,
    public validateDateOfBirthService: ValidateDateOfBirthService,
  ) {}

  ngOnInit(): void {
    this.handleForm();
  }

  handleSubmitForm() {}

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
