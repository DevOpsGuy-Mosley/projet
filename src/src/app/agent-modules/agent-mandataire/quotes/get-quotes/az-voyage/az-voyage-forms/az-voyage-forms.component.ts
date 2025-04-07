import { CommonToasterService } from "&app/@core/services/toaster/common-toaster.service";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { changeDateSeparator } from "&app/@core/utils/format-date";
import { CustomerInfos } from "&app/@shares";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { CountryModel } from "&app/agent-modules/models";
import { AZ_VOYAGE_TYPE_QUOTE } from "&app/agent-modules/models/azVoyage.module";
import { AzVoyageService } from "&app/agent-modules/services/az-voyage/az-voyage.service";
import { DatePipe } from "@angular/common";
import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  TrackByFunction,
} from "@angular/core";
import { FormGroup } from "@angular/forms";
import { Observable } from "rxjs";

@Component({
  selector: "app-az-voyage-forms",
  templateUrl: "./az-voyage-forms.component.html",
  styleUrls: ["./az-voyage-forms.component.scss"],
})
export class AzVoyageFormsComponent implements OnInit {
  @Input() quoteVoyageForms: FormGroup;
  @Input() customer: CustomerInfos;

  @Output() aftersubmit: EventEmitter<boolean> = new EventEmitter<boolean>();

  @Input() filteredTravelDestinationOptions: Observable<CountryModel[]>;
  @Input() countries: CountryModel[] = [];
  vayageSubscriptionForms: FormGroup;
  minDate: Date = new Date();
  currentDepartureDate: Date = new Date();
  isSubmitedLoading = false;

  constructor(
    private azVoyageService: AzVoyageService,
    private datepipe: DatePipe,
    private basicLoaderService: BasicLoaderService,
    public validateDateOfBirthService: ValidateDateOfBirthService,
    private commonToasterService: CommonToasterService,
  ) {}

  ngOnInit(): void {
    this.vayageSubscriptionForms = this.quoteVoyageForms.get(
      "vayageSubscriptionForms",
    ) as FormGroup;

    this.vayageSubscriptionForms.patchValue({
      departureDate: this.minDate,
      returnDate: this.currentDepartureDate,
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

  get returnDateErrors() {
    const field = this.vayageSubscriptionForms.get("returnDate");
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "return_date_warning_message";
      } else if (field?.errors?.["dateInvalid"]) {
        return "returnDate_dateInvalid_warning_message";
      } else if (field?.errors?.["invalidDate"]) {
        return "invalidDate_warning_message";
      }
    }
    return undefined;
  }

  get dateOfBirthErrors() {
    const field = this.vayageSubscriptionForms.get("dateOfBirth");
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "departureDate_warning_message";
      } else if (field?.errors?.["invalidAge"]) {
        return "age_voyage_validator_warning_message";
      } else {
        return "minDate_warning_message";
      }
    }
    return undefined;
  }

  get travelDestinationErrors() {
    const field = this.vayageSubscriptionForms.get("travelDestination");

    if (field?.errors && (field.touched || field.dirty)) {
      return "travel_destination_warning_message";
    }
    return undefined;
  }

  onDepartureDatechange(selectedDate: Date) {
    this.currentDepartureDate = selectedDate;
    this.vayageSubscriptionForms.patchValue({
      returnDate: this.currentDepartureDate,
    });
  }

  handleIstravelDestinationValidation(): boolean {
    const countryName = this.vayageSubscriptionForms
      .get("travelDestination")
      ?.value?.trim();

    const isCountryValid = this.countries.some(
      (country) => country.name_fr.toLowerCase() === countryName.toLowerCase(),
    );

    return isCountryValid;
  }

  private handleInvalidDestination() {
    this.commonToasterService.showToast({
      messageKey: "InvalidDestination_warning_message",
      title: "Erreur",
      type: "warning",
    });
  }

  private formatDateForSubmission(date: Date | string): string {
    return changeDateSeparator(date, this.datepipe, "yyyy-MM-dd");
  }

  private buildQuotePayload() {
    const formValues = this.vayageSubscriptionForms.value;

    return {
      typeQuote: AZ_VOYAGE_TYPE_QUOTE.FOR_A_THIRD_PARTY,
      dateDepart: this.formatDateForSubmission(formValues.departureDate),
      dateRetour: this.formatDateForSubmission(formValues.returnDate),
      dateNaissance: this.formatDateForSubmission(formValues.dateOfBirth),
      email: this.customer?.emailID,
      paysDestination: formValues.travelDestination,
    };
  }

  onSubmitAzVoyageCalcQuote(): void {
    if (!this.handleIstravelDestinationValidation()) {
      this.handleInvalidDestination();
      return;
    }

    const newQuoteVayage = this.buildQuotePayload();
    this.isSubmitedLoading = true;

    this.azVoyageService.postQuotesVoyageCalcQuote(newQuoteVayage).subscribe({
      next: () => {
        this.isSubmitedLoading = false;
        this.aftersubmit.emit(true);
      },
      error: () => {
        this.isSubmitedLoading = false;
        this.basicLoaderService.handleBundleLoading(false);
      },
    });
  }
}
