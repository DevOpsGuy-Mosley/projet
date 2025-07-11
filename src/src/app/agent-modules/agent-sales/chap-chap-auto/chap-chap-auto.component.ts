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
  AutoChapChapAssistance,
  AutoChapChapCotationResp,
  AutoChapChapFormulas,
  AutoSubscriptionSteperForms,
  ChapChapAutoType,
} from "../models/chap-chap-auto.modules";
import {
  NewEnergy,
  PERIODICITY,
  Profession,
} from "&app/agent-modules/models/commonDS";
import { MatRadioChange, MatRadioModule } from "@angular/material/radio";
import { CommonModule, DatePipe } from "@angular/common";
import { VehicleSpecificationsComponent } from "./vehicle-specifications-forms/vehicle-specifications-forms.component";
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
    VehicleSpecificationsComponent,
    AutoChapChapPaymentFormsComponent,
    OwnerInformationFormComponent,
  ],
  providers: [TranslateService, DatePipe],
  templateUrl: "./chap-chap-auto.component.html",
  styleUrl: "./chap-chap-auto.component.scss",
})
export class ChapChapAutoComponent {
  @ViewChild("stepper") myStepper: MatStepper;

  @ViewChild(AutoChapChapPaymentFormsComponent)
  autoChapChapPaymentFormsComponent: AutoChapChapPaymentFormsComponent;

  subscriptionChapChapForms: FormGroup<AutoSubscriptionSteperForms>;
  chapChapAutoType = ChapChapAutoType;
  selectedType: string;

  autoChapChapAssistance: AutoChapChapAssistance = {
    id: 0,
    indexAA: true,
    assistance: "AVANTAGE",
    montant: 0,
    selectionnable: 0,
    refs: "",
    mttc: 0,
  };

  isPrivateCar = true;
  isReadOnly = false;
  constructor(private fb: FormBuilder) {
    this.handlerSubscriptionChapChapForm();
  }

  handlerAutoTypeSelected(event: MatRadioChange) {
    this.selectedType = event.value;
    this.isPrivateCar = event.value === this.chapChapAutoType.CAT401;
    console.log("isPrivateCar ===>>", this.isPrivateCar);
  }

  handleAfterCalculate(calculateData: AutoChapChapCotationResp) {
    if (calculateData) {
      this.autoChapChapPaymentFormsComponent.handleAutoChapChapCotationRespToViews(
        calculateData,
      );

      setTimeout(() => {
        this.myStepper.selectedIndex = 2;
      }, 1);
    }
  }

  handledEdit(value: boolean) {
    this.isReadOnly = value;
  }

  handlerSubscriptionChapChapForm() {
    this.subscriptionChapChapForms = this.fb.group({
      vehicleSpecificationsForm: this.fb.group({
        energy: [NewEnergy.DEFAULT, Validators.required],
        fiscalPower: ["", Validators.required],
        numberSeats: [null as number, Validators.required],
        dateFirstCirculation: [null as Date, Validators.required],
        toitPanoramique: [false, Validators.required],
        protectionGPS: [false, Validators.required],
        registrationNo: [
          "",
          [
            Validators.required,
            // Validators.pattern(
            //   /^([A-Z]{2}-\d{4}-[A-Z]{2}|\d{4}[A-Z]{2}\d{2})$/,
            // ),
          ],
        ],
        autoChapChapType: [ChapChapAutoType.CAT401, Validators.required],
        newValue: ["", [Validators.required, nonZeroAmountValidator()]],
        marketValue: ["", [Validators.required, nonZeroAmountValidator()]],
        marke: ["", Validators.required],
        model: ["", Validators.required],
        chargeUtile: [""],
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
        autoChapChapAssistance: [this.autoChapChapAssistance],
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
        conditionsTermsAccepted: [false, Validators.required],
        exactInformationAccepted: [false, Validators.required],
        numberSeats: [0, Validators.required],
        dateFirstCirculation: [new Date(), Validators.required],
        toitPanoramique: [false, Validators.required],
        protectionGPS: [false, Validators.required],
        registrationNo: [
          "",
          [
            Validators.required,
            Validators.pattern(
              /^([A-Z]{2}-\d{4}-[A-Z]{2}|\d{4}[A-Z]{2}\d{2})$/,
            ),
          ],
        ],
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
        autoChapChapAssistance: [this.autoChapChapAssistance],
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
        conditionsTermsAccepted: [false, Validators.required],
        exactInformationAccepted: [false, Validators.required],
      }),
    });
  }
}
