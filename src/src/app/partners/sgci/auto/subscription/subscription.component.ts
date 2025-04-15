import { Component, ViewChild } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { MatStepper, MatStepperModule } from "@angular/material/stepper";
import { TranslateModule } from "@ngx-translate/core";
import { PartnerInfosComponent } from "./partner-infos/partner-infos.component";
import { VehiculeInformationComponent } from "./vehicule-information/vehicule-information.component";
import { AutoSubscriptionFormsSteperForms } from "../../modules/auto.modules";
import { DriverInformationComponent } from "./driver-information/driver-information.component";
import { FormsSummaryComponent } from "./forms-summary/forms-summary.component";
import { DatePipe } from "@angular/common";
import { MakePaymentFormsComponent } from "./make-payment-forms/make-payment-forms.component";
import { PaymentFormsComponent } from "./payment-forms/payment-forms.component";
import { PaymentSycapayFormsComponent } from "./payment-sycapay-forms/payment-sycapay-forms.component";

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
    FormsSummaryComponent,
    MakePaymentFormsComponent,
    PaymentFormsComponent,
    PaymentSycapayFormsComponent,
  ],
  templateUrl: "./subscription.component.html",
  styleUrl: "./subscription.component.scss",
})
export class SubscriptionComponent {
  autoSubscriptionForms: FormGroup<AutoSubscriptionFormsSteperForms>;
  @ViewChild("stepper") myStepper: MatStepper;

  constructor(
    private fb: FormBuilder,
    private datepipe: DatePipe,
  ) {
    this.handleQuoteAutoForms();
  }

  stepperIndexChange(event: number) {
    setTimeout(() => {
      this.myStepper.selectedIndex = event;
    }, 1);
  }

  handleUpdateSummaryForms() {
    const { partnerInfoForms, vehicleInfoForms, driverInfoForms } =
      this.autoSubscriptionForms.value;

    const dateno: string = driverInfoForms?.dateObtained;
    const dateObtained = this.datepipe.transform(dateno, "yyyy-MM-dd") || "";

    this.autoSubscriptionForms.get("formsSummary")?.patchValue({
      codePartner: partnerInfoForms?.codePartner ?? "",
      namePartner: partnerInfoForms?.namePartner ?? "",
      make: vehicleInfoForms?.make ?? "",
      model: vehicleInfoForms?.model ?? "",
      registrationNo: vehicleInfoForms?.registrationNo ?? "",
      chassisNo: vehicleInfoForms?.chassisNo ?? "",
      uploadDrivingLicence: driverInfoForms?.uploadDrivingLicence ?? "",
      drivingLicenceNo: driverInfoForms?.drivingLicenceNo ?? "",
      drivingLicenceCategory: driverInfoForms?.drivingLicenceCategory ?? "",
      isUsualdriver: driverInfoForms?.isUsualdriver ?? true,
      address: driverInfoForms?.address ?? "",
      dateObtained: dateObtained ?? "",
      obtainedPlace: driverInfoForms?.obtainedPlace ?? "",
      uploadIdentityCard: driverInfoForms?.uploadDrivingLicence ?? "",
      drivingTitle: driverInfoForms?.drivingTitle ?? "",
      firstname: driverInfoForms?.firstname ?? "",
      lastname: driverInfoForms?.lastname ?? "",
      contact: driverInfoForms?.contact ?? "",
      sign: "",
      acceptExactInfos: false,
      acceptGeneralInfo: false,
      effectiveDate: new Date(),
    });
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
        city: [""],
        dateObtained: ["", Validators.required],
        obtainedPlace: ["", Validators.required],
        uploadIdentityCard: [""],
        drivingTitle: [""],
        firstname: [""],
        lastname: [""],
        contact: [""],
      }),
      formsSummary: this.fb.group({
        codePartner: [],
        namePartner: [],
        make: [""],
        model: [""],
        registrationNo: [""],
        chassisNo: [""],
        uploadDrivingLicence: [""],
        drivingLicenceNo: [""],
        drivingLicenceCategory: [""],
        isUsualdriver: [true],
        address: [""],
        dateObtained: [""],
        obtainedPlace: [""],
        uploadIdentityCard: [""],
        drivingTitle: [""],
        firstname: [""],
        lastname: [""],
        contact: [""],
        sign: [""],
        acceptExactInfos: [false, Validators.required],
        acceptGeneralInfo: [false, Validators.required],
        effectiveDate: [new Date(), Validators.required],
      }),
      makePaymentForms: this.fb.group({
        productName: ["", Validators.required],
        amountPayable: ["", Validators.required],
        paymentMethod: ["", Validators.required],
      }),
      paymentForms: this.fb.group({
        holdersName: ["", Validators.required],
        cardNumber: ["", Validators.required],
        expirationMonth: ["", Validators.required],
        expirationYear: ["", Validators.required],
        securityCode: ["", Validators.required],
      }),
      paymentBySycapayForms: this.fb.group({
        offername: ["", Validators.required],
        amt: [""],
        memfee: [""],
        totamt: ["", Validators.required],
        agencycode: [""],
        reeciptid: [""],
        paymentDate: ["", Validators.required],
        paymentmethod: ["MP001", Validators.required],
        phoneNo: [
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
