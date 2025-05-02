import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { CustomerInfos } from "&app/@shares";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";

@Component({
  selector: "app-molo-molo",
  templateUrl: "./molo-molo.component.html",
  styleUrl: "./molo-molo.component.scss",
})
export class MoloMoloComponent implements OnInit {
  quoteMoloMoloForms: FormGroup<any>;
  customer: CustomerInfos;
  constructor(
    private fb: FormBuilder,
    private translationService: TranslationService,
  ) {}

  ngOnInit() {
    this.translationService.handleTranslation();
    this.handleQuoteVoyageForms();
  }

  handleQuoteVoyageForms() {
    this.quoteMoloMoloForms = this.fb.group({
      customerEtudesForms: this.fb.group({
        firstName: ["", Validators.required],
        lastName: ["", Validators.required],
        emailID: ["", [Validators.required, Validators.email]],
        phoneNumber: ["", Validators.required],
      }),

      moloMoloQuoteCalculeForms: this.fb.group({
        periodicity: ["", Validators.required],
        amount: ["", Validators.required],
        insuredType: ["", Validators.required],
        insuredFullname: ["", Validators.required],
        insuredDateOfBirth: [""],
        contractDuration: ["5", Validators.required],
        dateEffect: ["", Validators.required],
      }),
      moloMoloQuoteViewFroms: this.fb.group({
        dateArrive: [""],
        dateDepart: [""],
        dateExpiration: [""],
        dateNaissance: [""],
        dateSuppression: [""],
      }),
    });
  }
}
