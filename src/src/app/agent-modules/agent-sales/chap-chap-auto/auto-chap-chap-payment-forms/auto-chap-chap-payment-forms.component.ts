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

  constructor(
    private infoservice: InfoserviceServiceService,
    private userService: UserService,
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
}
