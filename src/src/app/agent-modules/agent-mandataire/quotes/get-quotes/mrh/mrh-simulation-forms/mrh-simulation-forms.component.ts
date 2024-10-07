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
  styleUrls: ["./mrh-simulation-forms.component.scss"],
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

  constructor() {}

  ngAfterViewInit(): void {
    this.mrhForms.get("mrhSimulationForms").valueChanges.subscribe((value) => {
      this.isAppartement =
        value.roomDescription === "Appartement" ? true : false;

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
    // console.log("field", field);
    if (field?.errors && (field.touched || field.dirty)) {
      return "contract_duration_warning_message";
    }

    return;
  }

  get insuredQualityErrors() {
    const field = this.mrhForms
      ?.get("mrhSimulationForms")
      ?.get("insuredQuality");
    // console.log("field", field);
    if (field?.errors && (field.touched || field.dirty)) {
      return "insured_quality_warning_message";
    }

    return;
  }

  get roomDescriptionErrors() {
    const field = this.mrhForms
      ?.get("mrhSimulationForms")
      ?.get("roomDescription");
    // console.log("field", field);
    if (field?.errors && (field.touched || field.dirty)) {
      return "room_description_warning_message";
    }

    return;
  }

  get partsNoErrors() {
    const field = this.mrhForms?.get("mrhSimulationForms")?.get("partsNo");
    // console.log("field", field);
    if (field?.errors && (field.touched || field.dirty)) {
      return "parts_no_errors_warning_message";
    }

    return;
  }
  get allITRisksErrors() {
    const field = this.mrhForms?.get("mrhSimulationForms")?.get("allITRisks");
    // console.log("field", field);
    if (field?.errors && (field.touched || field.dirty)) {
      return "allITRisks_warning_message";
    }

    return;
  }

  get monthlyRentOrValueErrors() {
    const field = this.mrhForms
      ?.get("mrhSimulationForms")
      ?.get("monthlyRentOrValue");
    // console.log("field", field);
    if (field?.errors && (field.touched || field.dirty)) {
      return "monthlyRent_or_value_warning_message";
    }

    return;
  }

  get totalContentErrors() {
    const field = this.mrhForms?.get("mrhSimulationForms")?.get("totalContent");
    // console.log("field", field);
    if (field?.errors && (field.touched || field.dirty)) {
      return "totalContent_warning_message";
    }

    return;
  }

  get effectiveDateErrors() {
    const field = this.mrhForms
      ?.get("mrhSimulationForms")
      ?.get("effectiveDate");
    // console.log("field", field);
    if (field?.errors && (field.touched || field.dirty)) {
      return "form_date_warning";
    }

    return;
  }
}
