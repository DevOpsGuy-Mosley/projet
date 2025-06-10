import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { CustomerInfos } from "&app/@shares";
import { Component, OnInit, ViewChild } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatStepper } from "@angular/material/stepper";
import {
  MoloMoloQuoteData,
  QuoteMoloMoloFormsSteperForms,
} from "&app/agent-modules/models/molo-molo.module";
import { QuoteSaveViewComponent } from "../quote-save-view/quote-save-view.component";

@Component({
  selector: "app-molo-molo-quote",
  templateUrl: "./molo-molo-quote.component.html",
  styleUrl: "./molo-molo-quote.component.scss",
})
export class MoloMoloQuoteComponent implements OnInit {
  quoteMoloMoloForms: FormGroup<QuoteMoloMoloFormsSteperForms>;
  @ViewChild("stepper") myStepper: MatStepper;

  @ViewChild(QuoteSaveViewComponent)
  viewChildQuoteSaveViewComponent: QuoteSaveViewComponent;

  customer: CustomerInfos;
  constructor(
    private fb: FormBuilder,
    private translationService: TranslationService,
  ) {}

  ngOnInit() {
    this.translationService.handleTranslation();
    this.handleQuoteMoloMoloForms();
  }

  aftersubmit(calculateData: MoloMoloQuoteData) {
    if (calculateData) {
      this.viewChildQuoteSaveViewComponent.getQuotesCalcQuoteRes(calculateData);
      setTimeout(() => {
        this.myStepper.selectedIndex = 1;
      }, 1);
    }
  }

  handleQuoteMoloMoloForms() {
    this.quoteMoloMoloForms = this.fb.group({
      moloMoloQuoteCalculeForms: this.fb.group({
        periodicity: ["", Validators.required],
        contractDuration: ["5", Validators.required],
        dateEffect: ["", Validators.required],
        option: ["", Validators.required],
        deathBenefit: ["", Validators.required],
        periodicPremium: ["", Validators.required],
      }),
    });
  }
}
