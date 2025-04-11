import { Component } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { MatStepperModule } from "@angular/material/stepper";
import { TranslateModule } from "@ngx-translate/core";
import { PartnerInfosComponent } from "./partner-infos/partner-infos.component";

@Component({
  selector: "app-subscription",
  standalone: true,
  imports: [
    MatStepperModule,
    TranslateModule,
    ReactiveFormsModule,
    PartnerInfosComponent,
  ],
  templateUrl: "./subscription.component.html",
  styleUrl: "./subscription.component.scss",
})
export class SubscriptionComponent {
  autoSubscriptionForms: FormGroup;

  constructor(private fb: FormBuilder) {
    this.handleQuoteAutoForms();
  }

  handleQuoteAutoForms() {
    this.autoSubscriptionForms = this.fb.group({
      partnerInfoForms: this.fb.group({
        codePartner: ["XXXXX", Validators.required],
        namePartner: ["SGCI", Validators.required],
      }),

      ownerInfoForms: this.fb.group({
        txtAddress: ["", Validators.required],
        txtCity: ["", Validators.required],
      }),

      vehicleInfoForms: this.fb.group({
        ddnMake: [""],
        txtModel: ["", Validators.required],
        txtRegistrationno: ["", Validators.required],
        txtChassisno: ["", [Validators.required]],
        ddnCertificateProof: ["", Validators.required],
        certificateProofUpload: [""],
        fileUpload: [[]],
      }),

      driverInfoForms: this.fb.group({
        licenseCategory: ["", Validators.required],
        licenseNumber: ["", Validators.required],
        dateObtained: ["", Validators.required],
        obtainedPlace: ["", Validators.required],
        fileNameGreyCard: [[], [Validators.required]],
        ddnTitle: [""],
        txtLastname: [""],
        txtFirstname: [""],
        txtContact: [""],
        isUsualdriver: [true],
      }),

      autoSummaryForms: this.fb.group({
        effdateFormControl: [""],
        agentFormControl: [""],
        txtAddress: [""],
        txtCity: [""],
        ddnMake: [""],
        txtModel: [""],
        txtRegistrationno: [""],
        txtChassisno: [""],
        ddnCertificateProof: [""],
        fileName: [""],
        ddnCategoryyes: [""],
        txtNumberyes: [""],
        txtDateofobtainingyes: [""],
        ddnPlaceofobtainingyes: [""],
        ddnTitle: [""],
        txtLastname: [""],
        txtFirstname: [""],
        txtContact: [""],
        ddnCategoryno: [""],
        txtNumberno: [""],
        txtDateofobtainingno: [""],
        ddnPlaceofobtainingno: [""],
        fileNameGreyCard: [""],
        accptFormControl: ["", Validators.required],
        chkAcceptCorrectInfo: ["", Validators.required],
        sign: [""],
      }),

      autopaySummaryForms: this.fb.group({
        offernameFormControl: [""],
        amtFormControl: [""],
        memfeeFormControl: [""],
        totamtFormControl: [""],
        agencycodeFormControl: [""],
        reeciptidFormControl: [""],
        paymntFormControl: ["", Validators.required],
        paymentmethodFormControl: ["MP001", Validators.required],
        phoneNoFormControl: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
      }),
    });
  }
}
