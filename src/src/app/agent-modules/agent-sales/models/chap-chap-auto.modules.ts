import { Energy } from "&app/agent-modules/models/commonDS";
import { FormControl, FormGroup } from "@angular/forms";

export interface AutoSubscriptionSteperForms {
  subscriptionForms: FormGroup<AutoChapChapSubscriptionForms>;

  //   paySummaryForms: FormGroup<VoyagePaySummaryForms>;
}

export interface AutoChapChapSubscriptionForms {
  energy: FormControl<Energy>;
  fiscalPower: FormControl<string>;
  numberSeats: FormControl<number>;
  dateFirstCirculation: FormControl<Date>;
  formulas: FormControl<AutoChapChapFormulas>;
  contractDuration: FormControl<string>;
  autoChapChapType: FormControl<ChapChapAutoType>;
  newValue: FormControl<string>;
  marketValue: FormControl<string>;
}

export enum AutoChapChapFormulas {
  MEDIUM = "MEDIUM",
  BASIC = "BASIC",
  BASICPLUS = "MEDIUM+",
  MINI = "MINI",
  DEFAULT = "",
}

export enum ChapChapAutoType {
  CAT401 = "401",
  CAT402 = "402",
  CAT403 = "403",
}
