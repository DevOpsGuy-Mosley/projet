import {
  AfterViewInit,
  Component,
  Input,
  TrackByFunction,
} from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { AutoSubscriptionSteperForms } from "../../models/chap-chap-auto.modules";
import { TranslateModule } from "@ngx-translate/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { CommonModule } from "@angular/common";
import { MatAutocompleteModule } from "@angular/material/autocomplete";
import { Observable } from "rxjs";
import {
  GetVechDetailsParam,
  VechDetails,
  Vehicle,
} from "&app/agent-modules/models/InfoServiceDS";
import { InfoserviceServiceService } from "&app/agent-modules/services/infoservice-service.service";
import { UserService } from "&app/@core/services/user-service";
import { UserModule } from "&app/@shares";
import { handleAutocompletionFilteredOptions } from "&app/@core/utils/handle-autocompletion-filtered-options";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MobilePaymentMethodViewsComponent } from "../../../../@shares/components/mobile-payment-method-views/mobile-payment-method-views.component";
import { PaymentMethodeResponse } from "&app/@shares/models/payment.module";
import { MatButtonModule } from "@angular/material/button";
import { MatDialog } from "@angular/material/dialog";
import { PaymentProcessModalesComponent } from "&app/@shares/components/payment-process-modales/payment-process-modales.component";
import { SUBSCRIPTION_PRODUCT_TYPE } from "&app/agent-modules/models";
import { MatStepperModule } from "@angular/material/stepper";

@Component({
  selector: "app-auto-chap-chap-payment-forms",
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
    MatDatepickerModule,
    MatButtonModule,
    MatStepperModule,
    MobilePaymentMethodViewsComponent,
  ],
  templateUrl: "./auto-chap-chap-payment-forms.component.html",
  styleUrl: "./auto-chap-chap-payment-forms.component.scss",
})
export class AutoChapChapPaymentFormsComponent implements AfterViewInit {
  @Input() subscriptionChapChapForms: FormGroup<AutoSubscriptionSteperForms>;
  filteredOptions: Observable<Vehicle[]>;

  minDate: Date = new Date();

  getVehicleDetailsParam: GetVechDetailsParam = {
    agentID: "",
    type: 0,
  };
  vehicleDetails: Vehicle[] = [];
  agentDtls: UserModule;

  paymentData: PaymentMethodeResponse;
  isValideNumber = false;
  isMethodeSelected = false;
  isOrangeSelected = false;
  isMtnSelected = false;
  isWaveSelected = false;
  isMoovSelected = false;

  constructor(
    private infoservice: InfoserviceServiceService,
    private userService: UserService,
    private readonly dialog: MatDialog,
  ) {}

  ngAfterViewInit(): void {
    this.agentDtls = this.userService.getUserInfos();
    this.getVehicleDetailsParam.agentID = this.agentDtls.codedp;
    this.vehicleMakeList();
  }

  get registrationNoErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("paymentForms")
      ?.get("registrationNo");

    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return null;
  }

  get makeErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("paymentForms")
      ?.get("marke");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }

  get modelErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("paymentForms")
      ?.get("model");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }
  get fullNameErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("paymentForms")
      ?.get("fullname");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }

  get phoneErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("paymentForms")
      ?.get("ownerContact");
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      } else if (field.errors?.["pattern"]) {
        return "allow_only_number_warning";
      } else if (field.errors?.["minlength"]) {
        return "phone_number_warning";
      }
    }
    return undefined;
  }

  get paymentTelephoneNumberErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("paymentForms")
      ?.get("paymentTelephoneNumber");
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      } else if (field.errors?.["pattern"]) {
        return "allow_only_number_warning";
      } else if (field.errors?.["minlength"]) {
        return "phone_number_warning";
      }
    }
    return undefined;
  }

  get dateEffectErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("paymentForms")
      ?.get("effectiveDate");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "form_date_warning";
      }
    }
    return undefined;
  }

  vehicleMakeList() {
    this.getVehicleDetailsParam.type = 0; // 1 for vehicle make
    this.infoservice
      .VehicleList(this.getVehicleDetailsParam)
      ?.subscribe(async (data: VechDetails) => {
        if (data.apistatus) {
          this.vehicleDetails = data.vehicleDtls;
          this.handleAutocompletion(this.vehicleDetails);
        }
      });
  }

  handleAutocompletion(vehiculeDetails: Vehicle[]) {
    const makeAbstractControl = this.subscriptionChapChapForms
      ?.get("paymentForms")
      ?.get("marke");

    this.filteredOptions = handleAutocompletionFilteredOptions(
      makeAbstractControl,
      vehiculeDetails,
    );
  }

  vehiculeDetailsTrackBy: TrackByFunction<{ make: string; model: string[] }> = (
    _: number,
    payementMethod: { make: string; model: string[] },
  ) => payementMethod.make;

  paymentmethodeSelected(methodSelected: PaymentMethodeResponse) {
    this.paymentData = methodSelected;
    this.isValideNumber = methodSelected.isValidPhoneNumber;

    this.isOrangeSelected = methodSelected.isOrange;
    this.isMtnSelected = methodSelected.isMtn;
    this.isWaveSelected = methodSelected.isWave;
    this.isMoovSelected = methodSelected.isMoov;
    this.isMethodeSelected = true;

    let selectedMethod: string | undefined;
    if (methodSelected.isOrange) {
      selectedMethod = "ORANGE";
    } else if (methodSelected.isMtn) {
      selectedMethod = "MTN";
    } else if (methodSelected.isWave) {
      selectedMethod = "WAVE";
    } else if (methodSelected.isMoov) {
      selectedMethod = "MOOV";
    }

    if (selectedMethod) {
      this.subscriptionChapChapForms
        .get("paymentForms")
        ?.get("paymentMethod")
        ?.setValue(selectedMethod);
    }
  }

  onSubmitToBuy() {
    const formData = this.subscriptionChapChapForms.value;
    console.log("formData ===>>", formData);
    this.handleDialogOpened();
  }

  handleDialogOpened() {
    const formValues = this.subscriptionChapChapForms.value;

    const paymentProcessData = {
      paymentNumber: formValues.paymentForms.paymentTelephoneNumber,
      fullName: formValues.paymentForms.fullname,
      premiumTotalPayer: 8000,
      numeroCotation: "DNSC0012458",
      response: {
        orderID: "250.638863744822254721",
        ussdOrange: "*144*1*1*250.638863744822254721#",
        ussdMtn: "*165*1*1*250.638863744822254721#",
      },
      productType: SUBSCRIPTION_PRODUCT_TYPE.CHAP_CHAP_MOTOCYCLE,
      paymentmethodeData: this.paymentData,
    };

    this.dialog.open(PaymentProcessModalesComponent, {
      data: paymentProcessData,
      width: "35%",
      disableClose: true,
    });
  }
}
