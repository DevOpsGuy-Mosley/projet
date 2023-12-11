import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { MatStepper } from "@angular/material/stepper";
import { QuoteGetquoteSolidasSubscriptionComponent } from "../quote-getquote-solidas-subscription/quote-getquote-solidas-subscription.component";
import { QuoteGetquoteSolidasViewquoteComponent } from "../quote-getquote-solidas-viewquote/quote-getquote-solidas-viewquote.component";
import { MessageService } from "primeng/api";
import { MatDialog } from "@angular/material/dialog";
import { SaveLifeQuoteValuesResp } from "&app/agent-modules/models/LifeQuoteCalcDS";
import { QuoteCreatingConditionsDialogComponent } from "../quote-creating-conditions-dialog/quote-creating-conditions-dialog.component";
import { CustomerInfos, CustomerShareService } from "&app/@shares";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";

@Component({
  selector: "app-quote-getquote-solidas-stepper",
  templateUrl: "./quote-getquote-solidas-stepper.component.html",
  styleUrls: ["./quote-getquote-solidas-stepper.component.scss"],
  providers: [MessageService],
})
export class QuoteGetquoteSolidasStepperComponent implements OnInit, OnDestroy {
  @ViewChild("stepper") myStepper: MatStepper;
  @ViewChild(QuoteGetquoteSolidasSubscriptionComponent)
  childquoteGetquoteSolidasViewquote: QuoteGetquoteSolidasViewquoteComponent;

  quote = false;
  subscpnstatus = false;

  saveLifeQuoteValuesResp: SaveLifeQuoteValuesResp;
  customer: CustomerInfos;
  quoteSolidasForm: FormGroup;

  constructor(
    private dialog: MatDialog,
    private customerShareService: CustomerShareService,
    private fb: FormBuilder,
  ) {
    this.handleQuoteEtudeForms();
  }

  ngOnInit() {
    this.getCustomerSubscript();
    this.onQuoteCreating();
  }

  getCustomerSubscript() {
    this.customerShareService.getCustomer().subscribe((currentCustomer) => {
      this.customer = currentCustomer;
    });
  }

  onQuoteCreating() {
    if (this.customer.emailID === "") {
      this.dialog.open(QuoteCreatingConditionsDialogComponent, {
        disableClose: true,
      });
    }
  }

  CheckSubscpnValidity(data: boolean) {
    this.subscpnstatus = data;
  }

  aftersubmit(isSaved: boolean) {
    if (isSaved) {
      this.childquoteGetquoteSolidasViewquote.onView();
      setTimeout(() => {
        this.myStepper.selectedIndex = 1;
      }, 1);
    }
  }

  handleQuoteEtudeForms() {
    this.quoteSolidasForm = this.fb.group({
      customerEtudesForms: this.fb.group({
        firstName: ["", Validators.required],
        lastName: ["", Validators.required],
        emailID: ["", [Validators.required, Validators.email]],
        phoneNumber: ["", Validators.required],
      }),

      formSolidasSubscription: this.fb.group({
        gender1FormControl: [""],
        initcontrbtn1FormControl: ["0"],
        dob1FormControl: [""],
        contlength1FormControl: ["10"],
        death1FormControl: [""],
        exstsolidasFormControl: [""],
        currentcontrbtnFormControl: [""],
        newcontrbtnFormControl: ["10000"],
        monthlycontrbtnFormControl: ["10000"],
        contrbtndate1FormControl: [""],
        gender2FormControl: [""],
        initcontrbtn2FormControl: [""],
        dob2FormControl: [""],
        contlength2FormControl: ["10"],
        death2FormControl: [""],
        contrbtndate2FormControl: [""],
        termsvgFormControl: [""],
      }),

      solidasViewQuoteForms: this.fb.group({
        productFormControl: [""],
        deathbenefitFormControl: [""],
        currentcontrbnFormControl: [""],
        newcontrbnFormControl: [""],
        difference1FormControl: [""],
        contribnFormControl: [""],
        withcurrentcontrbnFormControl: [""],
        withnewcontrbnFormControl: [""],
        difference2FormControl: [""],
        termFormControl: [""],
        withcurrentcontrbn2FormControl: [""],
        withnewcontrbn2FormControl: [""],
        difference3FormControl: [""],
        accumulationFormControl: [""],
        genderFormControl: [""],
        ageFormControl: [""],
        deathFormControl: [""],
        termcontFormControl: [""],
        monthFormControl: [""],
        loadingFormControl: [""],
        revaluationFormControl: [""],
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
