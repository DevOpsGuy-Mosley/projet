/* eslint-disable prettier/prettier */
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { TranslationService } from "&app/@core/utils";
import { QuotePackObsequeFormsSteperForms } from "&app/agent-modules/models/pack-obseque.module";
import { Component, OnInit, ViewChild } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatStepper } from "@angular/material/stepper";

@Component({
  selector: "app-pack-obseque",
  templateUrl: "./pack-obseque.component.html",
  styleUrl: "./pack-obseque.component.scss",
})
export class PackObsequeComponent implements OnInit {
  quotePackObsequeForms: FormGroup<QuotePackObsequeFormsSteperForms>;
  maxiDate: Date = new Date();
  @ViewChild("stepper") myStepper: MatStepper;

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
    
    });
  }


  handleAfterCalculate(event: unknown) {
    console.log("Calculated Data:", event);
    // Handle the calculated data as needed

    if (event) {
     
      setTimeout(() => {
        this.myStepper.selectedIndex = 2;
      }, 1);
    }
  }
}
