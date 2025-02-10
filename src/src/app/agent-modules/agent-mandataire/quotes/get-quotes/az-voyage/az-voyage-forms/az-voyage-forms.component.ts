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

@Component({
  selector: "app-az-voyage-forms",
  templateUrl: "./az-voyage-forms.component.html",
  styleUrls: ["./az-voyage-forms.component.scss"],
})
export class AzVoyageFormsComponent implements OnInit {
  @Input() quoteVoyageForms: FormGroup;
  @Input() countries: CountryModel[];
  @Input() customer: CustomerInfos;

  @Output() aftersubmit: EventEmitter<boolean> = new EventEmitter<boolean>();

  vayageSubscriptionForms: FormGroup;
  minDate: Date = new Date();
  isSubmitedLoading = false;

  constructor(
    private azVoyageService: AzVoyageService,
    private datepipe: DatePipe,
    private basicLoaderService: BasicLoaderService,
  ) {}

  ngOnInit(): void {
    this.vayageSubscriptionForms = this.quoteVoyageForms.get(
      "vayageSubscriptionForms",
    ) as FormGroup;

    this.vayageSubscriptionForms.patchValue({
      departureDate: this.minDate,
      dateArrive: this.minDate,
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

  get dateArriveErrors() {
    const field = this.vayageSubscriptionForms.get("dateArrive");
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

  onSubmitAzVoyageCalcQuote() {
    const dateDepart = changeDateSeparator(
      this.vayageSubscriptionForms.value.dateArrive,
      this.datepipe,
      "yyyy-MM-dd",
    );

    const dateRetour = changeDateSeparator(
      this.vayageSubscriptionForms.value.departureDate,
      this.datepipe,
      "yyyy-MM-dd",
    );

    const dateOfBirth = changeDateSeparator(
      this.vayageSubscriptionForms.value.dateOfBirth,
      this.datepipe,
      "yyyy-MM-dd",
    );

    const paysDestination =
      this.vayageSubscriptionForms.value.travelDestination;

    const newQuoteVayage = {
      typeQuote: AZ_VOYAGE_TYPE_QUOTE.FOR_A_THIRD_PARTY,
      dateDepart: dateDepart,
      dateRetour: dateRetour,
      dateNaissance: dateOfBirth,
      email: this.customer?.emailID,
      paysDestination: paysDestination?.name_fr,
    };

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
