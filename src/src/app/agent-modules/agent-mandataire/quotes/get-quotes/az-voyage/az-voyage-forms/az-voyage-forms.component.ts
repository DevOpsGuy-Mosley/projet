import { CountryModel } from "&app/agent-modules/models";
import { Component, Input, OnInit, TrackByFunction } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-az-voyage-forms",
  templateUrl: "./az-voyage-forms.component.html",
  styleUrls: ["./az-voyage-forms.component.scss"],
})
export class AzVoyageFormsComponent implements OnInit {
  @Input() quoteVoyageForms: FormGroup;
  @Input() countries: CountryModel[];
  vayageSubscriptionForms: FormGroup;
  minDate: Date = new Date();

  constructor() {}

  ngOnInit(): void {
    this.vayageSubscriptionForms = this.quoteVoyageForms.get(
      "vayageSubscriptionForms",
    ) as FormGroup;
    this.vayageSubscriptionForms.patchValue({
      departureDate: this.minDate,
      eturnDate: this.minDate,
      dateOfBirth: this.minDate,
    });
  }

  vehiculeDetailsTrackBy: TrackByFunction<CountryModel> = (_, country) =>
    country?.iso3;

  get departureDateErrors() {
    const field = this.vayageSubscriptionForms.get("departureDate");
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "departureDate_warning_message";
      } else {
        return "minDate_warning_message";
      }
    }

    return undefined;
  }

  get eturnDateErrors() {
    const field = this.vayageSubscriptionForms.get("eturnDate");
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "departureDate_warning_message";
      } else {
        return "minDate_warning_message";
      }
    }

    return undefined;
  }

  get dateOfBirthErrors() {
    const field = this.vayageSubscriptionForms.get("dateOfBirth");
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "departureDate_warning_message";
      } else {
        return "minDate_warning_message";
      }
    }
    return undefined;
  }
}
