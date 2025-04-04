import { CustomerInfos } from "&app/@shares";
import {
  INSUREDS_TYPE,
  PAYMENT_FREQUENCY,
  QUOTATION_AMOUNTS,
} from "&app/@shares/constants";
import { Component, Input, TrackByFunction } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-quote-form",
  templateUrl: "./quote-form.component.html",
  styleUrl: "./quote-form.component.scss",
})
export class QuoteFormComponent {
  @Input() quoteMoloMoloForms: FormGroup<any>;
  @Input() customer: CustomerInfos;

  paymentFrequencies = PAYMENT_FREQUENCY;
  quotationAmounts = QUOTATION_AMOUNTS;
  insuredsType = INSUREDS_TYPE;

  isSubmitedLoading = false;

  paymentFrequenciesTrackBy: TrackByFunction<{
    label: string;
    value: string;
    type: number;
  }> = (_, data) => data?.value;

  quotationAmountTrackBy: TrackByFunction<{
    label: string;
    value: number;
  }> = (_, data) => data?.value;
}
