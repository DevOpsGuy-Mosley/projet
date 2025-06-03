import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteSaveViewComponent } from "./quote-save-view.component";
import { TableModule } from "primeng/table";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { TranslationService } from "&app/@core/utils";
import {
  MoloMoloOption,
  PeriodicityLife,
} from "&app/agent-modules/models/molo-molo.module";
import { MoloMoloService } from "&app/agent-modules/services/molo-molo/molo-molo.service";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { Router } from "@angular/router";
import { MatStepperModule } from "@angular/material/stepper";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { By } from "@angular/platform-browser";
import { CdkStepper } from "@angular/cdk/stepper";
import { UserService } from "&app/@core/services/user-service";
import { of, throwError } from "rxjs";

const mockUserService = {
  getUserInfos: jasmine
    .createSpy()
    .and.returnValue({ nameid: "agent@example.com" }),
};

const mockMoloMoloService = {
  postQuotesSaveQuote: jasmine
    .createSpy()
    .and.returnValue(of({ quoteID: 123 })),
};

const mockBasicLoaderService = {
  handleBundleLoading: jasmine.createSpy(),
};

const mockRouter = {
  navigate: jasmine.createSpy(),
};

describe("QuoteSaveViewComponent", () => {
  let component: QuoteSaveViewComponent;
  let fixture: ComponentFixture<QuoteSaveViewComponent>;
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    const moloSpy = jasmine.createSpyObj("MoloMoloService", [
      "postQuotesSaveQuote",
    ]);
    const loaderSpy = jasmine.createSpyObj("BasicLoaderService", [
      "handleBundleLoading",
    ]);
    const routeSpy = jasmine.createSpyObj("Router", ["navigate"]);
    const spy = jasmine.createSpyObj("TranslationService", [
      "handleTranslation",
    ]);
    await TestBed.configureTestingModule({
      imports: [
        TableModule,
        HttpClientTestingModule,
        ReactiveFormsModule,
        MatStepperModule,
        MatButtonModule,
        NoopAnimationsModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader, // avoids real HTTP requests
          },
        }),
      ],
      providers: [
        { provide: TranslationService, useValue: spy },
        { provide: MoloMoloService, useValue: moloSpy },
        { provide: BasicLoaderService, useValue: loaderSpy },
        { provide: Router, useValue: routeSpy },
        { provide: CdkStepper, useValue: {} },
        { provide: UserService, useValue: mockUserService },
        { provide: MoloMoloService, useValue: mockMoloMoloService },
        { provide: BasicLoaderService, useValue: mockBasicLoaderService },
        { provide: Router, useValue: mockRouter },
        { provide: UserService, useValue: mockUserService },
      ],
      declarations: [QuoteSaveViewComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(QuoteSaveViewComponent);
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

  it('should return "WEEKLY" for PeriodicityLife.WEEKLY', () => {
    const result = component.formatPeriodicity(PeriodicityLife.WEEKLY);
    expect(result).toBe("WEEKLY");
  });

  it('should return "MONTHLY" for PeriodicityLife.MONTHLY', () => {
    const result = component.formatPeriodicity(PeriodicityLife.MONTHLY);
    expect(result).toBe("MONTHLY");
  });

  it('should return "QUARTERLY" for PeriodicityLife.QUARTERLY', () => {
    const result = component.formatPeriodicity(PeriodicityLife.QUARTERLY);
    expect(result).toBe("QUARTERLY");
  });

  it('should return "SEMI_ANNUAL" for PeriodicityLife.BIANNUAL', () => {
    const result = component.formatPeriodicity(PeriodicityLife.BIANNUAL);
    expect(result).toBe("SEMI_ANNUAL");
  });

  it('should return "ANNUAL" for PeriodicityLife.YEARLY', () => {
    const result = component.formatPeriodicity(PeriodicityLife.YEARLY);
    expect(result).toBe("ANNUAL");
  });

  it("should return an empty string for a value not in the map", () => {
    const result = component.formatPeriodicity(9999);
    expect(result).toBe("");
  });

  it("should disable the submit button when form is invalid", () => {
    const formGroup = component.quoteMoloMoloForms?.get(
      "moloMoloQuoteCalculeForms",
    ) as FormGroup;

    formGroup?.get("periodicPremium")?.setValue("");
    formGroup?.get("periodicPremium")?.markAsTouched();
    formGroup?.get("periodicPremium")?.updateValueAndValidity();

    fixture.detectChanges();

    const submitBtn = fixture.debugElement.query(
      By.css("#savebtn"),
    ).nativeElement;

    expect(submitBtn.disabled).toBeTrue();
  });

  it("should enable the submit button when form is valid and not loading", () => {
    component.isSubmitedLoading = false;
    component.quoteMoloMoloForms?.get("moloMoloQuoteCalculeForms").patchValue({
      deathBenefit: "lifeCover",
      periodicity: "monthly",
      contractDuration: "12",
      dateEffect: "03/06/2025", // Jan 1, 2025
      periodicPremium: "15000",
      option: "basic",
    });
    component.quoteMoloMoloForms.markAllAsTouched();
    fixture.detectChanges();

    const submitBtn = fixture.debugElement.query(
      By.css("#savebtn"),
    ).nativeElement;
    expect(submitBtn.disabled).toBeFalse();
  });

  it("should call onSubmitSaveQuote when submit button is clicked", () => {
    spyOn(component, "onSubmitSaveQuote"); // 👈 spy the method

    const mockFormData = {
      deathBenefit: "lifeCover",
      periodicity: "monthly",
      contractDuration: "12",
      dateEffect: "03/06/2025", // Jan 1, 2025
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

    component.isSubmitedLoading = false;

    fixture.detectChanges();

    const submitBtn = fixture.debugElement.query(By.css("#savebtn"));
    submitBtn.nativeElement.click(); // 👈 simulate click

    expect(component.onSubmitSaveQuote).toHaveBeenCalled(); // ✅ assert
  });

  it("should show spinner class when isSubmitedLoading is true", () => {
    component.isSubmitedLoading = true;
    fixture.detectChanges();

    const submitBtn = fixture.debugElement.query(
      By.css("#savebtn"),
    ).nativeElement;
    expect(submitBtn.classList).toContain("spinner");
  });

  it("should render the previous button with matStepperPrevious directive", () => {
    const prevBtn = fixture.debugElement.query(
      By.css("#previousbtnview"),
    ).nativeElement;
    expect(prevBtn).toBeTruthy();
  });

  it("should return correct string for quotation options", () => {
    expect(component.quotationOptions(MoloMoloOption.Standard)).toBe(
      "Standard",
    );
    expect(component.quotationOptions(MoloMoloOption.Medium)).toBe("Medium");
    expect(component.quotationOptions(MoloMoloOption.VIP)).toBe("VIP");
    expect(component.quotationOptions(MoloMoloOption.VVIP)).toBe("VVIP");
    expect(component.quotationOptions(999)).toBe("");
  });

  it("should return agent email from user service", () => {
    expect(component.getAgentMail()).toBe("agent@example.com");
  });

  it("should call services and navigate on successful quote save", () => {
    component.quotesMoloMoloCalculateQuote = {
      deathBenefit: 500000,
      deathPremium: 500000,
      capitalGuaranteedWithRate: 10000,
      rate: "3.5",
      totalamount: 200000,
      montantParEcheance: 4000,
      nombreEcheances: 5,
      endContractTime: "5",
      option: 1,
      paymentFrequecy: 2,
      effectiveDate: " 14/06/2025",
      contractTime: 1,
    }; // mock quote

    component.onSubmitSaveQuote();

    expect(component.isSubmitedLoading).toBeFalse();
    expect(mockBasicLoaderService.handleBundleLoading).toHaveBeenCalledWith(
      true,
    );
    expect(mockBasicLoaderService.handleBundleLoading).toHaveBeenCalledWith(
      false,
    );
    expect(mockMoloMoloService.postQuotesSaveQuote).toHaveBeenCalled();
    expect(mockRouter.navigate).toHaveBeenCalledWith([
      "/Mandataire/Quotes/ManageQuotes/SubscriptionMoloMolo/123",
    ]);
  });

  it("should stop loading if quote save fails", () => {
    mockMoloMoloService.postQuotesSaveQuote.and.returnValue(
      throwError(() => new Error("fail")),
    );

    component.onSubmitSaveQuote();

    expect(component.isSubmitedLoading).toBeFalse();
    expect(mockBasicLoaderService.handleBundleLoading).toHaveBeenCalledWith(
      false,
    );
  });
});
