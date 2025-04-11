import { handleAutocompletionFilteredOptions } from "&app/@core/utils/handle-autocompletion-filtered-options";
import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { DEFAULT_VEHICLE } from "&app/@shares/constants/qoutes";
import {
  GetVechDetailsParam,
  VechDetails,
  Vehicle,
} from "&app/agent-modules/models/InfoServiceDS";
import { InfoserviceServiceService } from "&app/agent-modules/services/infoservice-service.service";
import { CommonModule } from "@angular/common";
import { Component, Input, OnInit, TrackByFunction } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { MatAutocompleteModule } from "@angular/material/autocomplete";
import { MatButtonModule } from "@angular/material/button";
import { MatOptionModule } from "@angular/material/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatStepperModule } from "@angular/material/stepper";
import { MatToolbarModule } from "@angular/material/toolbar";
import { TranslateModule } from "@ngx-translate/core";
import { Observable } from "rxjs";

@Component({
  selector: "app-vehicule-information",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatAutocompleteModule,
    MatToolbarModule,
    MatOptionModule,

    TranslateModule,
    MatButtonModule,
    MatStepperModule,
  ],
  templateUrl: "./vehicule-information.component.html",
  styleUrl: "./vehicule-information.component.scss",
})
export class VehiculeInformationComponent implements OnInit {
  @Input() autoSubscriptionForms: FormGroup;

  getVechDetailsParam: GetVechDetailsParam = {
    agentID: "DP_4517",
    type: 0,
  };

  vechDetails: VechDetails;
  vehicleDtls: Vehicle[] = [DEFAULT_VEHICLE];
  filteredOptions: Observable<Vehicle[]>;

  constructor(
    private translationService: TranslationService,
    private infoservice: InfoserviceServiceService,
  ) {
    this.translationService.handleTranslation();
  }

  ngOnInit() {
    this.vehicleList();
  }

  vehicleList() {
    this.infoservice
      .VehicleList(this.getVechDetailsParam)
      .subscribe(async (data: VechDetails) => {
        this.vechDetails = data;
        if (this.vechDetails.apistatus) {
          this.vehicleDtls = this.vechDetails.vehicleDtls;
          this.handleAutocompletion(this.vehicleDtls);
        }
      });
  }

  handleAutocompletion(vehiculeDetails: Vehicle[]) {
    const makeAbstractControl = this.autoSubscriptionForms
      ?.get("vehicleInfoForms")
      ?.get("ddnMake");

    this.filteredOptions = handleAutocompletionFilteredOptions(
      makeAbstractControl,
      vehiculeDetails,
    );
  }

  vehiculeDetailsTrackBy: TrackByFunction<{ make: string; model: string[] }> = (
    _: any,

    payementMethod: { make: string },
  ) => payementMethod.make;

  get makeMotorErrors() {
    const field = this.autoSubscriptionForms
      ?.get("vehicleInfoForms")
      ?.get("ddnMake");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }
}
