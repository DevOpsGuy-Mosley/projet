import {
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit,
  ViewChild,
} from "@angular/core";
import { MatStepper } from "@angular/material/stepper";
import { QuoteGetquoteRetraiteSubscriptionComponent } from "../quote-getquote-retraite-subscription/quote-getquote-retraite-subscription.component";
import { QuoteGetquoteRetraiteViewquoteComponent } from "../quote-getquote-retraite-viewquote/quote-getquote-retraite-viewquote.component";
import { MessageService } from "primeng/api";

import { Router } from "@angular/router";
import { SaveLifeQuoteValuesResp } from "&app/agent-modules/models/LifeQuoteCalcDS";
import { QuoteCreatingConditionsDialogComponent } from "../quote-creating-conditions-dialog/quote-creating-conditions-dialog.component";
import { CustomerInfos, CustomerShareService } from "&app/@shares";
<<<<<<< HEAD:src/src/app/agent-modules/agent-mandataire/quotes/get-quotes/quote-getquote-retraite-stepper/quote-getquote-retraite-stepper.component.ts
=======
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
>>>>>>> a1d6890c (refactor(update-to-15): updated angular 14 to 15):src/src/app/agent-modules/qoutes/getquote/quote-getquote-retraite-stepper/quote-getquote-retraite-stepper.component.ts
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { PATH_QUOTES, TranslationService } from "&app/@core/utils";
import { formatWord } from "&app/@core/utils/format-words";
import {
  actualAgeCalculation,
  calculateMinAge,
} from "&app/@core/utils/age-calculation";
import { DatePipe } from "@angular/common";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { dateFormat } from "&app/@core/utils/format-date";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";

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
  minactage: number;
  someDate: Date;

  constructor(
    private messageService: MessageService,
    private router: Router,
    private customerShareService: CustomerShareService,
    private datepipe: DatePipe,
    private fb: FormBuilder,
    private _dialogService: DialogService,
    private customerService: CustomerServiceService,
    private cdr: ChangeDetectorRef,
    private translationService: TranslationService,
  ) {}

  ngOnInit() {
    this.someDate = new Date();
    this.translationService.handleTranslation();
    this.handleQuoteEtudeForms();
    this.getCustomerSubscript();
    this.onSelecteSubscriber();

    this.cdr.detectChanges();
  }

  getCustomerSubscript() {
    this.customerShareService.getCustomer().subscribe((currentCustomer) => {
      this.customer = currentCustomer;
    });
    this.initialiseFormValues();
  }

  initialiseFormValues() {
    let dateofBirth: string;
    if (typeof this.customer.dateofBirth === "string") {
      dateofBirth = dateFormat(
        this.customer.dateofBirth,
        this.customerService.isLeadSelected,
        this.datepipe,
      );
    } else {
      dateofBirth = this.customer?.dateofBirth;
    }

    const actualAge = actualAgeCalculation(new Date(dateofBirth));

    this.minactage = calculateMinAge(new Date(dateofBirth));

    const genderFormatted = formatWord(this.customer?.gender ?? "");

    if (actualAge < this.minactage) {
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("ageFormControl")
        ?.setValidators([Validators.min(this.minactage), Validators.required]);
    }

    this.quoteRetraiteForm?.get("retraiteSubscriptionForms")?.patchValue({
      genderFormControl: genderFormatted,
      dobFormControl: dateofBirth ?? "",
    });
  }

  onSelecteSubscriber() {
    if (this.customer.emailID === "") {
      const dialogRef = this._dialogService.showDialog(
        QuoteCreatingConditionsDialogComponent,
      );
      dialogRef.afterClosed().subscribe((isUpdateData) => {
        if (isUpdateData) {
          this.getCustomerSubscript();
        }
      });
    } else {
      this.getCustomerSubscript();
    }
  }

  aftersubmit(data: boolean) {
    if (data === true) {
      this.childquoteGetquoteRetraiteViewquote.onView();
      setTimeout(() => {
        this.myStepper.selectedIndex = 2;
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
    this.router.navigate([PATH_QUOTES.manageQuotes]);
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
        genderFormControl: ["", Validators.required],
        initcontrbtnFormControl: ["", Validators.required],
        dobFormControl: ["", Validators.required],
        ageFormControl: ["60", Validators.required],
        exstretFormControl: ["No"],
        currentcontrbtnFormControl: [""],
        newcontrbtnFormControl: ["10000"],
        monthlycontrbtnFormControl: ["10000", Validators.required],
        contrbtndateFormControl: [""],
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
