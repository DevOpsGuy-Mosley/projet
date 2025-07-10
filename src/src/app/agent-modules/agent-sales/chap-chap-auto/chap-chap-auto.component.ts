import { Component, ViewChild } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { MatStepper, MatStepperModule } from "@angular/material/stepper";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import {
  AutoChapChapCotationResp,
  AutoSubscriptionSteperForms,
  ChapChapAutoType,
} from "../models/chap-chap-auto.modules";
import {
  NewEnergy,
  PERIODICITY,
  Profession,
} from "&app/agent-modules/models/commonDS";
import { MatRadioChange, MatRadioModule } from "@angular/material/radio";
import { CommonModule } from "@angular/common";
import { SubscriptionFormsComponent } from "./subscription-forms/subscription-forms.component";
import { AutoChapChapPaymentFormsComponent } from "./auto-chap-chap-payment-forms/auto-chap-chap-payment-forms.component";
import { OwnerInformationFormComponent } from "./owner-information-form/owner-information-form.component";
import { nonZeroAmountValidator } from "&app/@core/utils/forms-validations";

@Component({
  selector: "app-chap-chap-auto",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatStepperModule,
    TranslateModule,
    MatRadioModule,
    SubscriptionFormsComponent,
    AutoChapChapPaymentFormsComponent,
    OwnerInformationFormComponent,
  ],
  providers: [TranslateService],
  templateUrl: "./chap-chap-auto.component.html",
  styleUrl: "./chap-chap-auto.component.scss",
})
export class ChapChapAutoComponent {
  @ViewChild("stepper") myStepper: MatStepper;

  subscriptionChapChapForms: FormGroup<AutoSubscriptionSteperForms>;
  chapChapAutoType = ChapChapAutoType;
  selectedType: string;

  isPrivateCar = true;
  isReadOnly = false;
  constructor(private fb: FormBuilder) {
    this.handlerSubscriptionChapChapForm();
  }

  handlerAutoTypeSelected(event: MatRadioChange) {
    console.log("event.value ===>>", event.value);
    this.selectedType = event.value;
    this.isPrivateCar = event.value === this.chapChapAutoType.CAT401;
  }

  handleAfterCalculate(calculateData: AutoChapChapCotationResp) {
    console.log("calculateData ===>>", calculateData);

    setTimeout(() => {
      this.myStepper.selectedIndex = 2;
    }, 1);
  }

  handledEdit(value: boolean) {
    this.isReadOnly = value;
  }

  handlerSubscriptionChapChapForm() {
    this.subscriptionChapChapForms = this.fb.group({
      subscriptionForms: this.fb.group({
        energy: [NewEnergy.DEFAULT, Validators.required],
        fiscalPower: ["", Validators.required],
        numberSeats: [0, Validators.required],
        dateFirstCirculation: [new Date(), Validators.required],
        toitPanoramique: [false, Validators.required],
        protectionGPS: [false, Validators.required],
        registrationNo: ["", Validators.required],
        autoChapChapType: [ChapChapAutoType.CAT401, Validators.required],
        newValue: ["", [Validators.required, nonZeroAmountValidator()]],
        marketValue: ["", [Validators.required, nonZeroAmountValidator()]],
        marke: ["", Validators.required],
        model: ["", Validators.required],
        tracteurRoutier: [false],
        remorqueAssocie: [false],
      }),
      ownerInformationForm: this.fb.group({
        firstname: ["", Validators.required],
        lastname: ["", Validators.required],
        profession: [Profession.DEFAULT, Validators.required],
        ownerContact: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
        contractDuration: [PERIODICITY.DEFAULT, Validators.required],
        effectiveDate: [new Date(), Validators.required],
      }),
      paymentForms: this.fb.group({
        paymentTelephoneNumber: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
        paymentMethod: ["", Validators.required],
      }),
    });
  }
}
