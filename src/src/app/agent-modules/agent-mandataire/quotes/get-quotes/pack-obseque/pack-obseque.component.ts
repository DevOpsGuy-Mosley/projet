/* eslint-disable prettier/prettier */
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { TranslationService } from "&app/@core/utils";
import { PACK_OBSEQUE_OPTIONS } from "&app/@shares/constants/molo-molo";
import { QuoteCalculeFormsData, QuotePackObsequeFormsSteperForms } from "&app/agent-modules/models/pack-obseque.module";
import { Component, OnInit, ViewChild } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatStepper } from "@angular/material/stepper";
import { QuotePackObsequeViewsComponent } from "./quote-pack-obseque-views/quote-pack-obseque-views.component";

@Component({
  selector: "app-pack-obseque",
  templateUrl: "./pack-obseque.component.html",
  styleUrl: "./pack-obseque.component.scss",
})
export class PackObsequeComponent implements OnInit {
  quotePackObsequeForms: FormGroup<QuotePackObsequeFormsSteperForms>;
  maxiDate: Date = new Date();
  @ViewChild("stepper") myStepper: MatStepper;

  @ViewChild(QuotePackObsequeViewsComponent)
    quotePackObsequeViewsComponent: QuotePackObsequeViewsComponent;
  


  constructor(private fb: FormBuilder,   
      private translationService: TranslationService,
      private validateDateOfBirthService: ValidateDateOfBirthService,
      
) {
  
  }
  ngOnInit(): void {
    this.translationService.handleTranslation();
     this.handleQuotePackObsequeForms();
  }

  handleQuotePackObsequeForms() {
    this.quotePackObsequeForms = this.fb.group({
      quoteCalculeForms: this.fb.group({
        periodicity: ["", Validators.required],
        dateOfBirthInsured : [new Date(this.validateDateOfBirthService.dateOfBirthMaxAsDAte()),  Validators.required ],
        dateEffect: [new Date(), Validators.required],
        insuredpersonsNumber: [0, Validators.required],
        dateOfBirthSpouse : [new Date(this.validateDateOfBirthService.dateOfBirthMaxAsDAte())],
        hasAddSpouse: ["NON", Validators.required],
      }),
    quoteSaveForms: this.fb.group({
        formulaOption: [PACK_OBSEQUE_OPTIONS[1], Validators.required],
    })
    });
  }


  handleAfterCalculate(quoteCalcule: QuoteCalculeFormsData) {
    console.log("Calculated Data:", quoteCalcule);
    // Handle the calculated data as needed
      if(quoteCalcule) {
            this.quotePackObsequeViewsComponent.handledQuoteInfo(quoteCalcule);
            setTimeout(() => {
              this.myStepper.selectedIndex = 1;
            }, 1);
      }
  }
}
