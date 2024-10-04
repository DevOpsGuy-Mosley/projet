import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteEtudesStepperComponent } from "./quote-getquote-etudes-stepper.component";
import { CustomerShareService } from "&app/@shares";
import { MatDialogModule, MatDialog } from "@angular/material/dialog";
import { TranslationService } from "&app/@core/utils";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { MAT_DATE_LOCALE, MatNativeDateModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";
import { DatePipe } from "@angular/common";
import { QuoteCustomerStepperComponent } from "../quote-customer-stepper/quote-customer-stepper.component";
import { QuoteGetquoteEtudesSubscriptionComponent } from "../quote-getquote-etudes-subscription/quote-getquote-etudes-subscription.component";
import { QuoteGetquoteEtudesViewquoteComponent } from "../quote-getquote-etudes-viewquote/quote-getquote-etudes-viewquote.component";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatStepperModule } from "@angular/material/stepper";
import { MatSelectModule } from "@angular/material/select";

describe("QuoteGetquoteEtudesStepperComponent", () => {
  let component: QuoteGetquoteEtudesStepperComponent;
  let fixture: ComponentFixture<QuoteGetquoteEtudesStepperComponent>;
  const matDialogSpy = jasmine.createSpyObj("MatDialog", ["open"]);
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        QuoteGetquoteEtudesStepperComponent,
        QuoteCustomerStepperComponent,
        QuoteGetquoteEtudesSubscriptionComponent,
        QuoteGetquoteEtudesViewquoteComponent,
      ],
      providers: [
        CustomerShareService,
        DatePipe,
        FormBuilder,
        TranslationService,
        { provide: MatDialog, useValue: matDialogSpy },
        { provide: MAT_DATE_LOCALE, useValue: "fr" },
      ],
      imports: [
        MatDialogModule,
        HttpClientTestingModule,
        NoopAnimationsModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatSelectModule,
        FormsModule,
        MatFormFieldModule,
        MatInputModule,
        ReactiveFormsModule,
        MatStepperModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
      teardown: { destroyAfterEach: false },
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteEtudesStepperComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);

    component.quoteEtudeForm = formBuilder.group({
      customerEtudesForms: formBuilder.group({
        firstName: ["", Validators.required],
        lastName: ["", Validators.required],
        emailID: ["", [Validators.required, Validators.email]],
        phoneNumber: ["", Validators.required],
      }),

      subscriptionEtudesForms: formBuilder.group({
        genderFormControl: ["", Validators.required],
        dobFormControl: ["", Validators.required],
        contlengthFormControl: ["10", Validators.required],
        exstpolicyFormControl: ["No"],
        contrbtndateFormControl: ["", Validators.required],
        termamtFormControl: [""],

        durationFormControl: ["5yr", Validators.required],
        amountFormControl: ["one"],
        initcontrbtnFormControl: [""],
        currentcontrbtnFormControl: [""],
        newcontrbtnFormControl: ["10000"],
        monthlycontrbtnFormControl: ["10000"],
      }),

      quoteEtudesViewForm: formBuilder.group({
        productFormControl: [{ value: "", disabled: true }],
        planFormControl: [{ value: "", disabled: true }],
        currentcontrbnFormControl: [{ value: "", disabled: true }],
        newcontrbnFormControl: [{ value: "", disabled: true }],
        difference1FormControl: [{ value: "", disabled: true }],
        contrbnFormControl: [{ value: "", disabled: true }],
        withcurrentcontrbnFormControl: [{ value: "", disabled: true }],
        withnewcontrbnFormControl: [{ value: "", disabled: true }],
        difference2FormControl: [{ value: "", disabled: true }],
        termsavingsFormControl: [{ value: "", disabled: true }],
        withcurrentcontrbn2FormControl: [{ value: "", disabled: true }],
        withnewcontrbn2FormControl: [{ value: "", disabled: true }],
        difference3FormControl: [{ value: "", disabled: true }],
        totalcontrbnFormControl: [{ value: "", disabled: true }],
        genderFormControl: [{ value: "", disabled: true }],
        ageFormControl: [{ value: "", disabled: true }],
        deathFormControl: [{ value: "", disabled: true }],
        termFormControl: [{ value: "", disabled: true }],
        monthFormControl: [{ value: "", disabled: true }],
        loadingFormControl: [{ value: "", disabled: true }],
        revaluationFormControl: [{ value: "", disabled: true }],
      }),
    });

    fixture.detectChanges();
  });
});
