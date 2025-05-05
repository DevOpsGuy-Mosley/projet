import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { CustomerInfos } from "&app/@shares";
import { Component, OnInit, ViewChild } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatStepper } from "@angular/material/stepper";
import { QuoteSaveViewComponent } from "./quote-save-view/quote-save-view.component";
import {
  MoloMoloInsuredType,
  QuoteMoloMoloFormsSteperForms,
} from "&app/agent-modules/models/molo-molo.module";

@Component({
  selector: "app-molo-molo",
  templateUrl: "./molo-molo.component.html",
  styleUrl: "./molo-molo.component.scss",
})
export class MoloMoloComponent implements OnInit {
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

  aftersubmit(data: boolean) {
    if (data) {
      this.viewChildQuoteSaveViewComponent.getQuotesCalcQuoteRes();
      setTimeout(() => {
        this.myStepper.selectedIndex = 1;
      }, 1);
    }
  }

  handleQuoteMoloMoloForms() {
    this.quoteMoloMoloForms = this.fb.group({
      moloMoloQuoteCalculeForms: this.fb.group({
        periodicity: ["", Validators.required],
        amount: ["", Validators.required],
        insuredType: [MoloMoloInsuredType.YOURSELF, Validators.required],
        insuredFullname: ["", Validators.required],
        insuredDateOfBirth: [""],
        contractDuration: ["5", Validators.required],
        dateEffect: ["", Validators.required],
        option: ["", Validators.required],
        periodicPremium: ["", Validators.required],
        deathBenefit: ["", Validators.required],
      }),
    });
  }
}
