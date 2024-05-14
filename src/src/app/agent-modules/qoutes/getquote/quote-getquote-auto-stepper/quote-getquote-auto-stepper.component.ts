import {
  AfterViewInit,
  Component,
  OnDestroy,
  OnInit,
  ViewChild,
} from "@angular/core";
import { MatStepper } from "@angular/material/stepper";
import { SaveAutoQuoteCalcValuesResp } from "&app/agent-modules/models/NonLifeQuoteDs";
import { Errors } from "&app/agent-modules/models/commonDS";
import { QuoteGetquoteAutoViewquoteComponent } from "../quote-getquote-auto-viewquote/quote-getquote-auto-viewquote.component";
import { CustomerInfos, CustomerShareService } from "&app/@shares";
import { MatDialog } from "@angular/material/dialog";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { TranslationService } from "&app/@core/utils";
import { formatWord } from "&app/@core/utils/format-words";
import { QuoteCreatingConditionsDialogComponent } from "../quote-creating-conditions-dialog/quote-creating-conditions-dialog.component";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-quote-getquote-auto-stepper",
  templateUrl: "./quote-getquote-auto-stepper.component.html",
  styleUrls: ["./quote-getquote-auto-stepper.component.scss"],
})
export class QuoteGetquoteAutoStepperComponent
  implements OnInit, OnDestroy, AfterViewInit
{
  @ViewChild("stepper") myStepper: MatStepper;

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
  quoteSelectedId = "";
  constructor(
    private customerShareService: CustomerShareService,
    private fb: FormBuilder,
    private translationService: TranslationService,
    private route: ActivatedRoute,
    private dialog: MatDialog,
  ) {
    this.handleQuoteAutoForms();
  }

  ngOnInit() {
    this.translationService.handleTranslation();
    this.getCustomerSubscript();
  }

  ngAfterViewInit(): void {
    this.onSelecteSubscriber();
  }

  getCustomerSubscript() {
    this.customerShareService.getCustomer().subscribe((currentCustomer) => {
      this.customer = currentCustomer;
    });
    this.initialiseFormValues();
  }

  initialiseFormValues() {
    const genderFormatted = formatWord(this.customer?.gender ?? "");
    this.quoteAutoForms?.get("autoSubscriptionForms")?.patchValue({
      genderFormControl: genderFormatted,
    });
  }

  onSelecteSubscriber() {
    if (this.customer.emailID === "") {
      const dialogRef = this.dialog.open(
        QuoteCreatingConditionsDialogComponent,
        // { disableClose: true },
      );

      dialogRef?.afterClosed().subscribe(() => {
        this.getCustomerSubscript();
      });
    } else {
      this.getCustomerSubscript();
    }
  }

  CheckSubscpnValidity(data: boolean) {
    this.subscpnstatus = data;
  }

  aftersubmit(isSaved: boolean) {
    if (isSaved) {
      this.childQuoteGetquoteAutoViewquoteComponent.onView();
      setTimeout(() => {
        this.myStepper.selectedIndex = 2;
      }, 1);
    }
  }

  handleQuoteAutoForms() {
    this.quoteAutoForms = this.fb.group({
      customerEtudesForms: this.fb.group({
        firstName: ["", Validators.required],
        lastName: ["", Validators.required],
        emailID: ["", [Validators.required, Validators.email]],
        phoneNumber: ["", Validators.required],
      }),

      autoSubscriptionForms: this.fb.group({
        ownershipFormControl: ["", Validators.required],
        insuredFormControl: [""],
        genderFormControl: ["", Validators.required],
        employmentFormControl: ["", Validators.required],
        fuelFormControl: [""],
        taxFormControl: [""],
        firstuseFormControl: [""],
        noseatFormControl: [""],
        effdateFormControl: ["", Validators.required],
        contlengthFormControl: ["10", Validators.required],
        newvalFormControl: [""],
        marktvalFormControl: [""],
        cubcapFormControl: [""],

        inssinceFormControl: [""],
        accdntFormControl: [""],
      }),

      autoViewquoteForms: this.fb.group({
        garantiesIncluses: [""],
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
