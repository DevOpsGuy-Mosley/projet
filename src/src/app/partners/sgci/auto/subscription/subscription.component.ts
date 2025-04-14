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
import { VehiculeInformationComponent } from "./vehicule-information/vehicule-information.component";
import { AutoSubscriptionFormsSteperForms } from "../../modules/auto.modules";
import { DriverInformationComponent } from "./driver-information/driver-information.component";

@Component({
  selector: "app-subscription",
  standalone: true,
  imports: [
    MatStepperModule,
    TranslateModule,
    ReactiveFormsModule,

    PartnerInfosComponent,
    VehiculeInformationComponent,
    DriverInformationComponent,
  ],
  templateUrl: "./subscription.component.html",
  styleUrl: "./subscription.component.scss",
})
export class SubscriptionComponent {
  autoSubscriptionForms: FormGroup<AutoSubscriptionFormsSteperForms>;

  constructor(private fb: FormBuilder) {
    this.handleQuoteAutoForms();
  }

  handleQuoteAutoForms() {
    this.autoSubscriptionForms = this.fb.group({
      partnerInfoForms: this.fb.group({
        codePartner: ["XXXXX", Validators.required],
        namePartner: ["SGCI", Validators.required],
      }),

      vehicleInfoForms: this.fb.group({
        make: ["", Validators.required],
        model: [""],
        registrationNo: ["", Validators.required],
        chassisNo: ["", Validators.required],
      }),
      driverInfoForms: this.fb.group({
        uploadDrivingLicence: [""],
        drivingLicenceNo: ["", Validators.required],
        drivingLicenceCategory: ["", Validators.required],
        isUsualdriver: [true, Validators.required],
        address: [""],
        dateObtained: ["", Validators.required],
        obtainedPlace: ["", Validators.required],
        uploadIdentityCard: [""],
        drivingTitle: [""],
        firstname: [""],
        lastname: [""],
        contact: [""],
      }),
    });
  }
}
