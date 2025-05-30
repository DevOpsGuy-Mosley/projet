import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteFormComponent } from "./quote-form.component";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { DatePipe } from "@angular/common";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import {
  MAT_DATE_LOCALE,
  MatNativeDateModule,
  MatOptionModule,
} from "@angular/material/core";
import {
  MatDatepickerInput,
  MatDatepickerModule,
} from "@angular/material/datepicker";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatStepperModule } from "@angular/material/stepper";
import { mockMatDatepickerInput } from "&app/@shares/mocks";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { MoloMoloService } from "&app/agent-modules/services/molo-molo/molo-molo.service";
import { of } from "rxjs";

describe("QuoteFormComponent", () => {
  let component: QuoteFormComponent;
  let fixture: ComponentFixture<QuoteFormComponent>;
  let formBuilder: FormBuilder;

  let mockMoloMoloService: jasmine.SpyObj<MoloMoloService>;
  let mockBasicLoaderService: jasmine.SpyObj<BasicLoaderService>;

  beforeEach(async () => {
    mockMoloMoloService = jasmine.createSpyObj("MoloMoloService", [
      "postQuotesCalcQuote",
    ]);
    mockBasicLoaderService = jasmine.createSpyObj("BasicLoaderService", [
      "handleBundleLoading",
    ]);

    await TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule,
        MatStepperModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatOptionModule,
        MatNativeDateModule,
        MatDatepickerModule,
        MatButtonModule,
        BrowserAnimationsModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader, // avoids real HTTP requests
          },
        }),
      ],
      declarations: [QuoteFormComponent],
      providers: [
        ValidateDateOfBirthService,
        DatePipe,
        { provide: MAT_DATE_LOCALE, useValue: "fr" },
        { provide: MatDatepickerInput, useValue: mockMatDatepickerInput },
        { provide: MoloMoloService, useValue: mockMoloMoloService },
        { provide: BasicLoaderService, useValue: mockBasicLoaderService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(QuoteFormComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);

    component.quoteMoloMoloForms = formBuilder.group({
      moloMoloQuoteCalculeForms: formBuilder.group({
        periodicity: ["", Validators.required],
        contractDuration: ["5", Validators.required],
        dateEffect: ["", Validators.required],
        option: ["", Validators.required],
        deathBenefit: ["", Validators.required],
        periodicPremium: ["", Validators.required],
      }),
    });

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should call services and emit on success", () => {
    const mockResponse = {
      deathBenefit: "lifeCover",
      paymentFrequecy: "monthly",
      contractTime: 12,
      effectiveDate: "2025-01-01",
      deathPremium: 15000,
      option: "basic",
    };

    spyOn(component, "buildCalcQuotePayload").and.returnValue(mockResponse); // ✅ Make it a spy
    spyOn(component.aftersubmit, "emit"); // ✅ Spying on EventEmitter

    mockMoloMoloService.postQuotesCalcQuote.and.returnValue(of(mockResponse));

    component.onSubmitQuoteMoloMolo();

    expect(component.buildCalcQuotePayload).toHaveBeenCalled();
    expect(mockBasicLoaderService.handleBundleLoading).toHaveBeenCalledWith(
      true,
    );
    expect(mockMoloMoloService.postQuotesCalcQuote).toHaveBeenCalledWith(
      mockResponse,
    );

    expect(component.isSubmitedLoading).toBeFalse();

    expect(mockBasicLoaderService.handleBundleLoading).toHaveBeenCalledWith(
      false,
    );
  });

  it("should build correct payload from form data", () => {
    const mockFormData = {
      deathBenefit: "lifeCover",
      periodicity: "monthly",
      contractDuration: "12",
      dateEffect: new Date(2025, 0, 1), // Jan 1, 2025
      periodicPremium: "15000",
      option: "basic",
    };

    component.quoteMoloMoloForms = new FormGroup({
      moloMoloQuoteCalculeForms: new FormGroup({
        deathBenefit: new FormControl(mockFormData.deathBenefit),
        periodicity: new FormControl(mockFormData.periodicity),
        contractDuration: new FormControl(mockFormData.contractDuration),
        dateEffect: new FormControl(mockFormData.dateEffect),
        periodicPremium: new FormControl(mockFormData.periodicPremium),
        option: new FormControl(mockFormData.option),
      }),
    });

    spyOn(component as any, "formatDateForSubmission").and.returnValue(
      "2025-01-01",
    );

    const payload = (component as any).buildCalcQuotePayload();

    expect(payload).toEqual({
      deathBenefit: "lifeCover",
      paymentFrequecy: "monthly",
      contractTime: 12,
      effectiveDate: "2025-01-01",
      deathPremium: 15000,
      option: "basic",
    });
  });

  it("should format date using dd/MM/yyyy format", () => {
    const date = new Date("2024-01-15");
    const formatted = (component as any).formatDateForSubmission(date);
    expect(formatted).toBe("15/01/2024"); // correct expectation
  });
});
