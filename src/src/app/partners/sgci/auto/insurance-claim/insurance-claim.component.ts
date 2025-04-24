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

  constructor(private fb: FormBuilder) {
    this.handleinsuranceClaimForms();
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
      }),

      damageForm: this.fb.group({
        policeStationName: ["", Validators.required],
        pvReference: ["", Validators.required],
        adverseInformation: ["", Validators.required],
        repairGarage: ["", Validators.required],
        hasAnyoneHurt: ["NON"],
      }),
    });
  }
}
