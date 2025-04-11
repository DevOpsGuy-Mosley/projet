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

@Component({
  selector: "app-subscription",
  standalone: true,
  imports: [
    MatStepperModule,
    TranslateModule,
    ReactiveFormsModule,
    PartnerInfosComponent,
    VehiculeInformationComponent,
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
        registrationno: ["", Validators.required],
        chassisno: ["", Validators.required],
      }),
    });
  }
}
