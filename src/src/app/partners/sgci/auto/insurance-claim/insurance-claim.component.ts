import { Component } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { MatStepperModule } from "@angular/material/stepper";
import { TranslateModule } from "@ngx-translate/core";
import { ContractInfoFormComponent } from "./contract-info-form/contract-info-form.component";
import { DamageFormComponent } from "./damage-form/damage-form.component";
import { InsuredInfoFormComponent } from "./insured-info-form/insured-info-form.component";
import { OcrDataVehicle } from "&app/@shares/models/ocr.model";
import { Router } from "@angular/router";

@Component({
  selector: "app-insurance-claim",
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatStepperModule,
    TranslateModule,

    ContractInfoFormComponent,
    DamageFormComponent,
    InsuredInfoFormComponent,
  ],
  templateUrl: "./insurance-claim.component.html",
  styleUrl: "./insurance-claim.component.scss",
})
export class InsuranceClaimComponent {
  insuranceClaimForms: FormGroup<any>;
  ocrDataVehicleRegistrationDoc: OcrDataVehicle;

  constructor(
    private fb: FormBuilder,
    private router: Router,
  ) {
    this.handleinsuranceClaimForms();
  }

  getVehicleRegistrationDoc(ocrDataVehicleRegistrationDoc: OcrDataVehicle) {
    this.ocrDataVehicleRegistrationDoc = ocrDataVehicleRegistrationDoc;
  }

  onBackToLandingPage() {
    this.router.navigate(["/Partners/SGCI/Auto"]);
  }

  handleinsuranceClaimForms() {
    this.insuranceClaimForms = this.fb.group({
      contractInfoForm: this.fb.group({
        vehicleRegistrationDoc: [""],
        claimType: ["AUTO", Validators.required],
        contractNo: ["", Validators.required],
        formulas: ["", Validators.required],
        vehicleRegistrationNumber: ["", Validators.required],
        make: ["", Validators.required],
        lossCircumstances: ["", Validators.required],
        visibleDamage: ["", Validators.required],
        claimDateTime: ["", Validators.required],
        dateTime: ["", Validators.required],
      }),

      damageForm: this.fb.group({
        policeStationName: [""],
        pvReference: [""],
        adverseInformation: [""],
        repairGarage: ["", Validators.required],
        hasMadeObservation: ["", Validators.required],
        hasAnyoneHurt: ["NON"],
        uploadDrivingLicence: [""],
        uploadDamagePhoto: [""],
        uploadVehicleInspection: [""],
        uploadInsuranceCertificate: [""],
      }),

      insuredInfoForm: this.fb.group({
        insuredFullname: ["", Validators.required],
        email: ["", [Validators.required, Validators.email]],
        sign: ["", Validators.required],
        whatsappPhoneNo: [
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
