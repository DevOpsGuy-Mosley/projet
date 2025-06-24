import { Customer, UniqueEmailRes } from "&app/agent-modules/models";
import { SubscriptionMoloMoloForms } from "&app/agent-modules/models/molo-molo.module";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { CommonModule } from "@angular/common";
import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormGroup, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-email-exist-form",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    TranslateModule,
  ],
  templateUrl: "./email-exist-form.component.html",
  styleUrl: "./email-exist-form.component.scss",
})
export class EmailExistFormComponent {
  @Input() subscriptionMoloMoloForms: FormGroup<SubscriptionMoloMoloForms>;

  @Output() handleEmailExitFormGoToNext: EventEmitter<boolean> =
    new EventEmitter<boolean>();
  uniqueEmailRes: UniqueEmailRes;
  constructor(private customerServiceService: CustomerServiceService) {}

  get emailErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("emailExistForm")
      ?.get("email");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "email_required";
      } else if (field.errors?.["email"]) {
        return "emailvalide_warning";
      }
    }
    return undefined;
  }

  onGoToNext() {
    const emailExistFormData =
      this.subscriptionMoloMoloForms?.get("emailExistForm").value;

    this.checkCustomerEmailValidators(emailExistFormData.email);
  }

  checkCustomerEmailValidators(email: string): void {
    this.customerServiceService.uniqueCustomerEmailValidators(email).subscribe({
      next: (res: any) => {
        console.log("res ==>>", res);
        if (res.status) {
          this.uniqueEmailRes = res.data;
          this.patchInsuredForm(res.data);
          this.handleEmailExitFormGoToNext.emit(true);
        } else {
          this.handleEmailExitFormGoToNext.emit(true);
        }
      },
    });
  }

  private patchInsuredForm(data: Customer): void {
    this.subscriptionMoloMoloForms.get("moloMoloInsuredForms")?.patchValue({
      customerID: data?.customerID,
      firstname: data?.firstname,
      lastname: data?.lastname ?? "",
      birthdate: data?.birthdate ?? "",
      birthplace: data?.birthplace ?? "",
      phone: data?.phone ?? "",
      matrimonialstatus: data?.matrimonialstatus ?? "",
      idCardType: data?.idCardType ?? "",
      idNumber: data?.idNumber ?? "",
      gender: data?.gender ?? "",
      address: data?.address !== "" ? data?.address : "N/A",
      postalAddress: data?.postalAddress ?? "",
      accountNumber: data?.accountNumber ?? 0,
      agentCode: "",
      profession: data?.profession ?? "",
      employer: data?.employer ?? "",
      rib: data?.rib ?? "",
      idDiapazon: data?.idDiapazon,
      uploadIdDocument: undefined,
    });
  }
}
