import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { CustomerDetails } from "&app/agent-modules/models/AgentPoliciesDS";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { DatePipe } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatDialogRef } from "@angular/material/dialog";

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

  constructor(
    private CustomerService: CustomerServiceService,
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<unknown>,
    public datepipe: DatePipe,
    public validateDateOfBirthService: ValidateDateOfBirthService
  ) {
    this.handleViewCustomerForm();
  }

  ngOnInit() {
    this.idDiapazon = this.CustomerService.getId();
    this.customerlist = this.CustomerService.getCustomerList();

    this.customerlist.forEach((element) => {
      if (element.idDiapazon == this.idDiapazon) {
        this.viewCustomerForm.patchValue({
          firstname: element.firstname,
          lastname: element.lastname,
          gender: element.gender,
          phone: element.phone,
          email: element.email,
          birthdate: element.birthdate,
        });
      }
    });
  }

  onCancel() {
    this.dialogRef.close(CstmzoneCustomerdtlsViewpopupComponent);
  }

  handleSubmit() {
    this.isSubmitedLoading = true;
    this.CustomerService.updateCustomer(this.viewCustomerForm.value).subscribe(
      () => {
        this.isSubmitedLoading = false;
        this.dialogRef.close(CstmzoneCustomerdtlsViewpopupComponent);
      }
    );
  }

  handleViewCustomerForm() {
    this.viewCustomerForm = this.formBuilder.group({
      firstname: ["", Validators.required],
      lastname: ["", Validators.required],
      gender: ["", Validators.required],
      birthdate: ["", Validators.required],
      phone: ["", Validators.required],
      email: ["", [Validators.required, Validators.email]],
    });
  }
}
