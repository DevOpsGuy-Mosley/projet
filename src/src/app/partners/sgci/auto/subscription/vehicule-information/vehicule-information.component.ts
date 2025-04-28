import { AutoMakeService } from "&app/@core/services/auto/auto-make.service";
import { handleAutocompletionFilteredOptions } from "&app/@core/utils/handle-autocompletion-filtered-options";
import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { DEFAULT_VEHICLE } from "&app/@shares/constants/qoutes";
import { AutoMakeDto } from "&app/@shares/models/auto";
import { VechDetails, Vehicle } from "&app/agent-modules/models/InfoServiceDS";
import { CommonModule } from "@angular/common";
import { Component, Input, OnInit, TrackByFunction } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { MatAutocompleteModule } from "@angular/material/autocomplete";
import { MatButtonModule } from "@angular/material/button";
import { MatOptionModule } from "@angular/material/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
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
    MatIconModule,
  ],
  templateUrl: "./vehicule-information.component.html",
  styleUrl: "./vehicule-information.component.scss",
})
export class VehiculeInformationComponent implements OnInit {
  @Input() autoSubscriptionForms: FormGroup;

  getVechDetailsParam: AutoMakeDto = {
    custemerID: 0,
    type: 0,
  };

  vechDetails: VechDetails;
  vehicleDtls: Vehicle[] = [DEFAULT_VEHICLE];
  filteredOptions: Observable<Vehicle[]>;

  constructor(
    private translationService: TranslationService,
    private autoMakeService: AutoMakeService,
  ) {
    this.translationService.handleTranslation();
  }

  ngOnInit() {
    this.vehicleList();
  }

  vehicleList() {
    this.autoMakeService
      .autoMakeList(this.getVechDetailsParam)
      .subscribe(async (data: VechDetails) => {
        this.vechDetails = data;
        this.vehicleDtls = this.vechDetails.autoMotor;
        this.handleAutocompletion(this.vehicleDtls);
      });
  }

  handleAutocompletion(vehiculeDetails: Vehicle[]) {
    const makeAbstractControl = this.autoSubscriptionForms
      ?.get("vehicleInfoForms")
      ?.get("make");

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
