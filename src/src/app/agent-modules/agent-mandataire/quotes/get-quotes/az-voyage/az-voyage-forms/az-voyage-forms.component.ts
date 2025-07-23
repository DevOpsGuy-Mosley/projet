import { CommonToasterService } from "&app/@core/services/toaster/common-toaster.service";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { changeDateSeparator } from "&app/@core/utils/format-date";
import { CustomerInfos } from "&app/@shares";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { CountryModel } from "&app/agent-modules/models";
import { AZ_VOYAGE_TYPE_QUOTE } from "&app/agent-modules/models/azVoyage.module";
import { AzVoyageService } from "&app/agent-modules/services/az-voyage/az-voyage.service";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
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
import { EditLeadToCustomerComponent } from "../../edit-lead-to-customer/edit-lead-to-customer.component";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";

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
    private customerServiceService: CustomerServiceService,
    private _dialogService: DialogService,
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

  private buildQuotePayload(email?: string) {
    const { departureDate, returnDate, dateOfBirth, travelDestination } =
      this.vayageSubscriptionForms.value;

    const customerEmail = email ?? this.customer?.emailID;

    return {
      typeQuote: AZ_VOYAGE_TYPE_QUOTE.FOR_A_THIRD_PARTY,
      dateDepart: this.formatDateForSubmission(departureDate),
      dateRetour: this.formatDateForSubmission(returnDate),
      dateNaissance: this.formatDateForSubmission(dateOfBirth),
      email: customerEmail,
      paysDestination: travelDestination,
    };
  }

  onSubmit() {
    this.checkCustomerEmailValidators();
  }

  checkCustomerEmailValidators() {
    this.customerServiceService
      .uniqueCustomerEmailValidators(this.customer?.emailID ?? "")
      .subscribe((data) => {
        if (data?.exists) {
          this.handleAzVoyageCalcQuote();
        } else {
          this.handledEditLeadToCustomerComponent();
        }
      });
  }

  handledEditLeadToCustomerComponent() {
    const dialogRef = this._dialogService.showDialog(
      EditLeadToCustomerComponent,
      { email: this.customer.emailID },
    );

    dialogRef.afterClosed().subscribe((value) => {
      if (value.isUpdateData) {
        this.handleAzVoyageCalcQuote(value?.email);
      } else {
        this.isSubmitedLoading = false;
      }
    });
  }
  handleAzVoyageCalcQuote(email?: string): void {
    if (!this.handleIstravelDestinationValidation()) {
      this.handleInvalidDestination();
      return;
    }
    this.basicLoaderService.handleBundleLoading(true);
    const newQuoteVayage = this.buildQuotePayload(email);
    this.isSubmitedLoading = true;

    this.azVoyageService.postQuotesVoyageCalcQuote(newQuoteVayage).subscribe({
      next: () => {
        this.isSubmitedLoading = false;
        this.aftersubmit.emit(true);
        this.basicLoaderService.handleBundleLoading(false);
      },
      error: () => {
        this.isSubmitedLoading = false;
        this.basicLoaderService.handleBundleLoading(false);
      },
    });
  }
}
