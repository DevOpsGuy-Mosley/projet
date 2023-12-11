import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { MatStepper } from "@angular/material/stepper";
import { QuoteGetquoteRetraiteSubscriptionComponent } from "../quote-getquote-retraite-subscription/quote-getquote-retraite-subscription.component";
import { QuoteGetquoteRetraiteViewquoteComponent } from "../quote-getquote-retraite-viewquote/quote-getquote-retraite-viewquote.component";
import { MessageService } from "primeng/api";

import { Router } from "@angular/router";
import { SaveLifeQuoteValuesResp } from "&app/agent-modules/models/LifeQuoteCalcDS";
import { QuoteCreatingConditionsDialogComponent } from "../quote-creating-conditions-dialog/quote-creating-conditions-dialog.component";
import { CustomerInfos, CustomerShareService } from "&app/@shares";
import { MatDialog } from "@angular/material/dialog";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";

@Component({
  selector: "app-quote-getquote-retraite-stepper",
  templateUrl: "./quote-getquote-retraite-stepper.component.html",
  styleUrls: ["./quote-getquote-retraite-stepper.component.scss"],
  providers: [MessageService],
})
export class QuoteGetquoteRetraiteStepperComponent
  implements OnInit, OnDestroy
{
  @ViewChild("stepper") myStepper: MatStepper;
  @ViewChild(QuoteGetquoteRetraiteSubscriptionComponent)
  childquoteGetquoteRetraiteSubscription: QuoteGetquoteRetraiteSubscriptionComponent;
  @ViewChild(QuoteGetquoteRetraiteViewquoteComponent)
  childquoteGetquoteRetraiteViewquote: QuoteGetquoteRetraiteViewquoteComponent;

  quote = false;
  retage = true;
  selectedTabIndex = 0;
  subscpnstatus = false;
  isSubmitedLoading = false;

  saveLifeQuoteValuesResp: SaveLifeQuoteValuesResp;
  customer: CustomerInfos;
  quoteRetraiteForm: FormGroup;

  constructor(
    private messageService: MessageService,
    private router: Router,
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

  aftersubmit(data: boolean) {
    if (data === true) {
      this.childquoteGetquoteRetraiteViewquote.onView();
      setTimeout(() => {
        this.myStepper.selectedIndex = 1;
      }, 1);
    }
  }

  async submitsubscription() {
    if (this.retage === false) {
      alert("Minimum duration of the contract is 5 years");
    } else if (this.childquoteGetquoteRetraiteSubscription) {
      await this.childquoteGetquoteRetraiteSubscription.onSubmit();
    }
  }

  showTopCenter(severity = "success", summary: string, detail: string) {
    this.messageService.add({
      key: "tc",
      severity: severity,
      summary: summary,
      detail: detail,
      life: 3000,
    });
    this.router.navigate(["Quotes/ManageQuotes"]);
  }

  clear() {
    this.messageService.clear();
  }

  handleQuoteEtudeForms() {
    this.quoteRetraiteForm = this.fb.group({
      customerEtudesForms: this.fb.group({
        firstName: ["", Validators.required],
        lastName: ["", Validators.required],
        emailID: ["", [Validators.required, Validators.email]],
        phoneNumber: ["", Validators.required],
      }),

      retraiteSubscriptionForms: this.fb.group({
        gender1FormControl: [""],
        initcontrbtn1FormControl: [""],
        dob1FormControl: [""],
        age1FormControl: ["60"],
        exstretFormControl: [""],
        currentcontrbtnFormControl: [""],
        newcontrbtnFormControl: ["10000"],
        monthlycontrbtnFormControl: ["10000"],
        contrbtndate1FormControl: [""],
        gender2FormControl: [""],
        initcontrbtn2FormControl: ["0"],
        dob2FormControl: [""],
        age2FormControl: ["60"],
        contrbtndate2FormControl: [""],
        defndbnftFormControl: [""],
      }),

      retraiteViewQuoteForms: this.fb.group({
        productFormControl: [""],
        currentcontrbnFormControl: [""],
        newcontrbnFormControl: [""],
        difference1FormControl: [""],
        withcurrentcontrbnFormControl: [""],
        withnewcontrbnFormControl: [""],
        difference2FormControl: [""],
        withcurrentcontrbn2FormControl: [""],
        withnewcontrbn2FormControl: [""],
        difference3FormControl: [""],
        genderFormControl: [""],
        ageFormControl: [""],
        termFormControl: [""],
        monthFormControl: [""],
        loadingFormControl: [""],
        revaluationFormControl: [""],
        contribnFormControl: [""],
        termcontFormControl: [""],
        accumulationFormControl: [""],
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
