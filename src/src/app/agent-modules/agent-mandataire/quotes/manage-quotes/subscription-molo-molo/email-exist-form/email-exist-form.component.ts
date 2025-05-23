import { UniqueEmailRes } from "&app/agent-modules/models";
import { SubscriptionMoloMoloForms } from "&app/agent-modules/models/molo-molo.module";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { CommonModule } from "@angular/common";
import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormGroup, FormsModule, ReactiveFormsModule } from "@angular/forms";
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
    console.log("emailExistFormData", emailExistFormData);

    this.checkCustomerEmailValidators(emailExistFormData.email);
  }

  checkCustomerEmailValidators(email: string) {
    this.customerServiceService.uniqueCustomerEmailValidators(email).subscribe({
      next: (res) => {
        console.log("res==>>>", res);
        this.uniqueEmailRes = res;
        this.handleEmailExitFormGoToNext.emit(true);

        this.subscriptionMoloMoloForms.get("moloMoloInsuredForms")?.patchValue({
          firstname: res.data?.firstname,
          lastname: res.data?.lastname ?? "",
          birthdate: res.data?.birthdate ?? "",
          birthplace: res.data?.birthplace ?? "",
          phone: res.data?.phone ?? "",
          matrimonialstatus: res.data?.matrimonialstatus ?? "",
          idCardType: res.data?.idCardType ?? "",
          idNumber: res.data?.idNumber ?? "",
          gender: res.data?.gender ?? "",
          address: res.data?.address !== "" ? res.data?.address : "N/A",
          postalAddress: res.data?.postalAddress ?? "",
          accountNumber: res.data?.accountNumber ?? 0,
          agentCode: "",
          profession: res.data?.profession ?? "",
          employer: res.data?.employer ?? "",
          rib: res.data?.rib ?? "",
          idDiapazon: res.data?.idDiapazon,
          uploadIdDocument: undefined,
        });
      },
      error: () => {
        this.handleEmailExitFormGoToNext.emit(false);
      },
    });
  }
}
