import {
  CONTRACT_DURATIONS,
  INSURED_QUALITIES,
  PARTS_NO,
  ROOM_DESCRIPTION,
} from "&app/@shares/constants";
import {
  AfterViewInit,
  Component,
  Input,
  TrackByFunction,
} from "@angular/core";
import { FormGroup, Validators } from "@angular/forms";

@Component({
  selector: "app-mrh-simulation-forms",
  templateUrl: "./mrh-simulation-forms.component.html",
})
export class MrhSimulationFormsComponent implements AfterViewInit {
  @Input() mrhForms: FormGroup;
  contractDurations = CONTRACT_DURATIONS;
  insuredQualites = INSURED_QUALITIES;
  roomDescriptions = ROOM_DESCRIPTION;
  partsNo = PARTS_NO;

  isAppartement = false;

  minDate: Date = new Date();
  minCurrentDate: Date = new Date();
  maxDate: Date = new Date();
  maxDate1: Date = new Date();

  ngAfterViewInit(): void {
    this.mrhForms.get("mrhSimulationForms").valueChanges.subscribe((value) => {
      this.isAppartement = value.roomDescription === "Appartement";

      if (this.isAppartement) {
        this.mrhForms
          .get("mrhSimulationForms")
          ?.get("floorNo")
          ?.setValidators([Validators.required]);
      } else {
        this.mrhForms
          .get("mrhSimulationForms")
          ?.get("floorNo")
          ?.removeValidators([Validators.required]);

        this.mrhForms
          ?.get("mrhSimulationForms")
          ?.get("floorNo")
          ?.updateValueAndValidity();
      }
    });

    this.handleSetDate();
  }

  handleSetDate() {
    this.minDate.setDate(this.minDate.getDate() + 1);
    this.maxDate.setDate(this.minDate.getDate() + 90);

    const maxDate = new Date();
    this.maxDate1.setFullYear(maxDate.getFullYear() - 18);
  }

  contractDurationTrackBy: TrackByFunction<{
    label: string;
    value: string;
    type: number;
  }> = (_, data) => data?.value;

  insuredQualitesTrackBy: TrackByFunction<{
    label: string;
    value: string;
  }> = (_, data) => data?.value;

  roomDescriptionTrackBy: TrackByFunction<{
    label: string;
    value: string;
  }> = (_, data) => data?.value;

  partNoTrackBy: TrackByFunction<{
    label: string;
    value: number;
  }> = (_, data) => data?.value;

  get contractDurationErrors() {
    const field = this.mrhForms
      ?.get("mrhSimulationForms")
      ?.get("contractDuretion");
    if (field?.errors && (field.touched || field.dirty)) {
      return "contract_duration_warning_message";
    }

    return undefined;
  }

  get insuredQualityErrors() {
    const field = this.mrhForms
      ?.get("mrhSimulationForms")
      ?.get("insuredQuality");

    if (field?.errors && (field.touched || field.dirty)) {
      return "insured_quality_warning_message";
    }

    return undefined;
  }

  get roomDescriptionErrors() {
    const field = this.mrhForms
      ?.get("mrhSimulationForms")
      ?.get("roomDescription");

    if (field?.errors && (field.touched || field.dirty)) {
      return "room_description_warning_message";
    }

    return undefined;
  }

  get partsNoErrors() {
    const field = this.mrhForms?.get("mrhSimulationForms")?.get("partsNo");
    if (field?.errors && (field.touched || field.dirty)) {
      return "parts_no_errors_warning_message";
    }

    return undefined;
  }

  get monthlyRentOrValueErrors() {
    const field = this.mrhForms
      ?.get("mrhSimulationForms")
      ?.get("monthlyRentOrValue");
    if (field?.errors && (field.touched || field.dirty)) {
      return "monthlyRent_or_value_warning_message";
    }

    return undefined;
  }

  get totalContentErrors() {
    const field = this.mrhForms?.get("mrhSimulationForms")?.get("totalContent");
    if (field?.errors && (field.touched || field.dirty)) {
      return "totalContent_warning_message";
    }

    return undefined;
  }

  get effectiveDateErrors() {
    const field = this.mrhForms
      ?.get("mrhSimulationForms")
      ?.get("effectiveDate");
    if (field?.errors && (field.touched || field.dirty)) {
      return "form_date_warning";
    }

    return undefined;
  }
}
