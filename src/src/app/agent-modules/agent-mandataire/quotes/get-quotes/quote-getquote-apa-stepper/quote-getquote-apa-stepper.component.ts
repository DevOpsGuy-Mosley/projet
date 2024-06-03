import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { MatStepper } from "@angular/material/stepper";

import { QuoteGetquoteApaSubscriptionComponent } from "../quote-getquote-apa-subscription/quote-getquote-apa-subscription.component";
import { QuoteGetquoteApaViewquoteComponent } from "../quote-getquote-apa-viewquote/quote-getquote-apa-viewquote.component";
import { MessageService } from "primeng/api";
<<<<<<< HEAD:src/src/app/agent-modules/agent-mandataire/quotes/get-quotes/quote-getquote-apa-stepper/quote-getquote-apa-stepper.component.ts
=======
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
>>>>>>> a1d6890c (refactor(update-to-15): updated angular 14 to 15):src/src/app/agent-modules/qoutes/getquote/quote-getquote-apa-stepper/quote-getquote-apa-stepper.component.ts
import { CustomerInfos, CustomerShareService, UserModule } from "&app/@shares";
import { QuoteCreatingConditionsDialogComponent } from "../quote-creating-conditions-dialog/quote-creating-conditions-dialog.component";
import { UserService } from "&app/@core/services/user-service";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { TranslationService } from "&app/@core/utils";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";

@Component({
  selector: "app-quote-getquote-apa-stepper",
  templateUrl: "./quote-getquote-apa-stepper.component.html",
  styleUrls: ["./quote-getquote-apa-stepper.component.scss"],
  providers: [MessageService],
})
export class QuoteGetquoteApaStepperComponent implements OnInit, OnDestroy {
  @ViewChild("stepper") myStepper: MatStepper;

  @ViewChild(QuoteGetquoteApaSubscriptionComponent)
  childquoteGetquoteApaSubscription: QuoteGetquoteApaSubscriptionComponent;

  @ViewChild(QuoteGetquoteApaViewquoteComponent)
  childquoteGetquoteApaViewquote: QuoteGetquoteApaViewquoteComponent;

  agentDtls: UserModule;

  customer: CustomerInfos;
  quoteApaForms: FormGroup;
  minactage: number;
  minDate: Date;

  constructor(
    private userService: UserService,
    private fb: FormBuilder,
    private customerShareService: CustomerShareService,
    private translationService: TranslationService,
    private _dialogService: DialogService,
  ) {}

  ngOnInit() {
    setTimeout(() => {
      // Code qui modifie les valeurs ici
      this.translationService.handleTranslation();
      this.agentDtls = this.userService.getUserInfos();
      this.getCustomerSubscript();
      this.onQuoteCreating();
    }, 100);
    this.handleQuoteEtudeForms();
  }

  getCustomerSubscript() {
    this.customerShareService.getCustomer().subscribe((currentCustomer) => {
      this.customer = currentCustomer;
      this.handeFormInitialisation();
    });
  }

  handeFormInitialisation() {
    this.minDate = new Date();
    this.minDate.setDate(this.minDate?.getDate() + 1);

    this.quoteApaForms?.get("aPASubscriptionForms")?.patchValue({
      effdateFormControl: this.minDate,
      prosportFormControl: "No",
    });
  }

  onQuoteCreating() {
    if (this.customer.emailID === "") {
      this._dialogService.showDialog(QuoteCreatingConditionsDialogComponent);
    }
  }

  aftersubmit(data: boolean) {
    if (data) {
      this.childquoteGetquoteApaViewquote.onView();
      setTimeout(() => {
        this.myStepper.selectedIndex = 2;
      }, 1);
    }
  }

  SubmitSubscptn() {
    if (this.childquoteGetquoteApaSubscription) {
      this.childquoteGetquoteApaSubscription.onSubmit();
    }
  }

  handleQuoteEtudeForms() {
    this.quoteApaForms = this.fb.group({
      customerEtudesForms: this.fb.group({
        firstName: ["", Validators.required],
        lastName: ["", Validators.required],
        emailID: ["", [Validators.required, Validators.email]],
        phoneNumber: ["", Validators.required],
      }),

      aPASubscriptionForms: this.fb.group({
        primaryactFormControl: ["", Validators.required],
        manualworkFormControl: ["", Validators.required],
        prosportFormControl: ["No"],
        illnessFormControl: ["No"],
        deathFormControl: ["", Validators.required],
        disabilityFormControl: [""],
        medexpFormControl: [""],
        effdateFormControl: [""],
        personalaccinsFormControl: ["No"],
        terminationFormControl: ["No"],
        reasonFormControl: [""],
      }),
      quoteApaViewFroms: this.fb.group({
        productFormControl: [""],
        premiumFormControl: [""],
        deathFormControl: [""],
        disabilityFormControl: [""],
        medicalFormControl: [""],
        effdateFormControl: [""],
        enddateFormControl: [""],
      }),
    });
  }

  ngOnDestroy() {
    this.customerShareService.setCustomer({
      emailID: "",
      firstName: "",
      lastName: "",
      phoneNumber: "",
      dateofBirth: "",
    });
  }
}
