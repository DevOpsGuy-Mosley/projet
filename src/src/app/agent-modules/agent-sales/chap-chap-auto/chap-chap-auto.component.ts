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
  AutoChapChapFormulas,
  AutoSubscriptionSteperForms,
  ChapChapAutoType,
} from "../models/chap-chap-auto.modules";
import { Energy } from "&app/agent-modules/models/commonDS";
import { MatRadioChange, MatRadioModule } from "@angular/material/radio";
import { CommonModule } from "@angular/common";
import { SubscriptionFormsComponent } from "./subscription-forms/subscription-forms.component";
import { AutoChapChapPaymentFormsComponent } from "./auto-chap-chap-payment-forms/auto-chap-chap-payment-forms.component";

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

  handleAfterCalculate(calculateData: any) {
    console.log("calculateData ===>>", calculateData);

    setTimeout(() => {
      this.myStepper.selectedIndex = 1;
    }, 1);
  }

  handledEdit(value: boolean) {
    this.isReadOnly = value;
  }

  handlerSubscriptionChapChapForm() {
    this.subscriptionChapChapForms = this.fb.group({
      subscriptionForms: this.fb.group({
        energy: [Energy.DEFAULT, Validators.required],
        fiscalPower: ["", Validators.required],
        numberSeats: [0, Validators.required],
        dateFirstCirculation: [new Date(), Validators.required],
        formulas: [AutoChapChapFormulas.DEFAULT, Validators.required],
        contractDuration: ["", Validators.required],
        autoChapChapType: [ChapChapAutoType.CAT401, Validators.required],
        newValue: [""],
        marketValue: [""],
      }),
      paymentForms: this.fb.group({
        registrationNo: ["", Validators.required],
        marke: ["", Validators.required],
        model: ["", Validators.required],
        fullname: ["", Validators.required],
        ownerContact: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
        effectiveDate: [new Date(), Validators.required],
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
