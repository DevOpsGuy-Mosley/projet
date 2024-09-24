import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ChapChapPaymentComponent } from "./chap-chap-payment.component";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";
import { PaymentFormsContentComponent } from "./payment-forms-content/payment-forms-content.component";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
  MatDialogRef,
} from "@angular/material/dialog";
import { CdkAccordionModule } from "@angular/cdk/accordion";
import { MatStepperModule } from "@angular/material/stepper";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { DatePipe } from "@angular/common";
import { RouterTestingModule } from "@angular/router/testing";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatDividerModule } from "@angular/material/divider";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { GuarantieesIncludedViewComponent } from "&app/@shares/components/guarantiees-included-view/guarantiees-included-view.component";
import { SubscriptionFormsContentComponent } from "./subscription-forms-content/subscription-forms-content.component";
import { PaymentMethodeViewComponent } from "&app/@shares/components/payment-methode-view/payment-methode-view.component";
import { MatIconModule } from "@angular/material/icon";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatChipsModule } from "@angular/material/chips";
import { CustomDateAdapter } from "&app/@shares/mocks/CustomDateAdapterL";
import { MAT_DATE_FORMATS, DateAdapter } from "@angular/material/core";

import { of } from "rxjs";
import { MatButtonModule } from "@angular/material/button";
import { TranslationService } from "&app/@core/utils";
import { MatAutocompleteModule } from "@angular/material/autocomplete";
import { MatSelectModule } from "@angular/material/select";

describe("ChapChapPaymentComponent", () => {
  let component: ChapChapPaymentComponent;
  let fixture: ComponentFixture<ChapChapPaymentComponent>;
  let fb: FormBuilder;
  let matDialog: jasmine.SpyObj<MatDialog>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<any>>;
  let mockTranslationService: jasmine.SpyObj<TranslationService>;
  let paymentFormsContentComponentSpy: jasmine.SpyObj<PaymentFormsContentComponent>;
  beforeEach(async () => {
    mockTranslationService = jasmine.createSpyObj("TranslationService", [
      "handleTranslation",
    ]);
    paymentFormsContentComponentSpy = jasmine.createSpyObj(
      "PaymentFormsContentComponent",
      ["handlePaymentView"],
    );
    matDialog = jasmine.createSpyObj("MatDialog", ["open"]);
    dialogRefSpy = jasmine.createSpyObj("MatDialogRef", ["afterClosed"]);
    dialogRefSpy.componentInstance = {};

    await TestBed.configureTestingModule({
      declarations: [
        ChapChapPaymentComponent,
        PaymentFormsContentComponent,
        GuarantieesIncludedViewComponent,
        SubscriptionFormsContentComponent,
        PaymentMethodeViewComponent,
      ],
      providers: [
        DatePipe,
        FormBuilder,
        { provide: TranslationService, useValue: mockTranslationService },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: MAT_DATE_FORMATS, useValue: {} },
        { provide: DateAdapter, useClass: CustomDateAdapter },
        { provide: MatDialog, useValue: matDialog },
        { provide: MatDialogRef, useValue: dialogRefSpy },
      ],
      imports: [
        ReactiveFormsModule,
        MatDialogModule,
        CdkAccordionModule,
        BrowserAnimationsModule,
        HttpClientTestingModule,
        MatStepperModule,
        RouterTestingModule,
        MatSelectModule,
        MatCheckboxModule,
        MatDividerModule,
        MatIconModule,
        MatButtonModule,
        MatDatepickerModule,
        MatChipsModule,
        MatFormFieldModule,
        MatAutocompleteModule,
        MatInputModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChapChapPaymentComponent);
    component = fixture.componentInstance;
    fb = TestBed.inject(FormBuilder);

    matDialog.open.and.returnValue(dialogRefSpy);
    dialogRefSpy.afterClosed.and.returnValue(of({}));

    component.paymentFormsContentComponent = paymentFormsContentComponentSpy;

    component.chapChapForms = fb.group({
      subscriptionForms: fb.group({
        cubcapFormControl: ["C50", Validators.required],
        contractDuration: ["YEARLY", Validators.required],
        registrationNumber: ["", Validators.required],
        modelMotor: ["", Validators.required],
        makeMotor: ["", Validators.required],
        fullName: ["", Validators.required],
        ownerContact: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
        effDate: ["", Validators.required],
      }),

      paymentForms: fb.group({
        acceptConditions: [""],
        acceptCorrectInfo: [""],
        paymentNumber: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
      }),
    });
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should call handleTranslation on init", () => {
    expect(mockTranslationService.handleTranslation).toHaveBeenCalled();
  });

  it("should initialize the form", () => {
    expect(component.chapChapForms).toBeDefined();
    expect(
      component.chapChapForms.get("subscriptionForms.cubcapFormControl")?.value,
    ).toEqual("C50");
    expect(
      component.chapChapForms.get("paymentForms.paymentNumber"),
    ).toBeTruthy();
  });

  // it("should handle aftersubmit correctly with valid motorcycle data", () => {
  //   component.aftersubmit(mockCotationMotorcycleResp);

  //   expect(component.isSubmited).toBeTrue();
  //   expect(
  //     paymentFormsContentComponentSpy.handlePaymentView,
  //   ).toHaveBeenCalledWith(mockCotationMotorcycleResp);
  // });

  it("should display translated labels for stepper steps", () => {
    const compiled = fixture.nativeElement;
    const stepLabels = compiled.querySelectorAll(".mat-step-label");

    expect(stepLabels[0].textContent).toContain("Sub_modl");
    expect(stepLabels[1].textContent).toContain("payment");
  });
});
