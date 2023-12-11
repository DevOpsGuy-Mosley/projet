import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { MatStepper } from "@angular/material/stepper";
import { QuoteGetquoteAutoSubscriptionComponent } from "../quote-getquote-auto-subscription/quote-getquote-auto-subscription.component";
import { SaveAutoQuoteCalcValuesResp } from "&app/agent-modules/models/NonLifeQuoteDs";
import { Errors } from "&app/agent-modules/models/commonDS";
import { QuoteGetquoteAutoViewquoteComponent } from "../quote-getquote-auto-viewquote/quote-getquote-auto-viewquote.component";
import { CustomerInfos, CustomerShareService } from "&app/@shares";
import { QuoteCreatingConditionsDialogComponent } from "../quote-creating-conditions-dialog/quote-creating-conditions-dialog.component";
import { MatDialog } from "@angular/material/dialog";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";

@Component({
  selector: "app-quote-getquote-auto-stepper",
  templateUrl: "./quote-getquote-auto-stepper.component.html",
  styleUrls: ["./quote-getquote-auto-stepper.component.scss"],
})
export class QuoteGetquoteAutoStepperComponent implements OnInit, OnDestroy {
  @ViewChild("stepper") myStepper: MatStepper;
  @ViewChild(QuoteGetquoteAutoSubscriptionComponent)
  childquoteGetquoteAutoSubscription: QuoteGetquoteAutoSubscriptionComponent;
  @ViewChild(QuoteGetquoteAutoViewquoteComponent)
  childQuoteGetquoteAutoViewquoteComponent: QuoteGetquoteAutoViewquoteComponent;

  subscpnstatus = false;
  isSubmitedLoading = false;
  errors: Errors = {
    errorrCode: "",
    actualError: "",
    errorrTitle: "",
    errorrMessage: "",
  };
  saveAutoQuoteCalcValuesResp: SaveAutoQuoteCalcValuesResp = {
    quoteID: 0,
    apiStatus: false,
    apiErrorDtls: this.errors,
  };

  customer: CustomerInfos;
  quoteAutoForms: FormGroup;

  constructor(
    private customerShareService: CustomerShareService,
    private dialog: MatDialog,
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
      this.childQuoteGetquoteAutoViewquoteComponent.onView();
      setTimeout(() => {
        this.myStepper.selectedIndex = 1;
      }, 1);
    }
  }

  SubmitSubscptn() {
    if (this.subscpnstatus) {
      this.childquoteGetquoteAutoSubscription.onSubmit();
    }
  }

  handleQuoteEtudeForms() {
    this.quoteAutoForms = this.fb.group({
      customerEtudesForms: this.fb.group({
        firstName: ["", Validators.required],
        lastName: ["", Validators.required],
        emailID: ["", [Validators.required, Validators.email]],
        phoneNumber: ["", Validators.required],
      }),

      autoSubscriptionForms: this.fb.group({
        ownershipFormControl: [""],
        insured1FormControl: [""],
        inssince1FormControl: [""],
        accdnt1FormControl: [""],
        gender1FormControl: [""],
        employment1FormControl: [""],
        fuelFormControl: [""],
        taxFormControl: [""],
        firstuseFormControl: [""],
        noseatFormControl: [""],
        effdate1FormControl: [""],
        contlength1FormControl: ["10"],
        newvalFormControl: [""],
        marktvalFormControl: [""],
        insured2FormControl: [""],
        inssince2FormControl: [""],
        accdnt2FormControl: [""],
        gender2FormControl: [""],
        employment2FormControl: [""],
        effdate2FormControl: [""],
        contlength2FormControl: ["10"],
        cubcapFormControl: [""],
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
