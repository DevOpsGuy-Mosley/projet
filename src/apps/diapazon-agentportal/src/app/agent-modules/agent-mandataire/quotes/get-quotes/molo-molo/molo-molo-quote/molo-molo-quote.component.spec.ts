import {
  ComponentFixture,
  fakeAsync,
  TestBed,
  tick,
} from "@angular/core/testing";

import { MoloMoloQuoteComponent } from "./molo-molo-quote.component";
import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import {
  HttpClientTestingModule,
  provideHttpClientTesting,
} from "@angular/common/http/testing";
import { MatButtonModule } from "@angular/material/button";
import { MatStepper, MatStepperModule } from "@angular/material/stepper";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
} from "@ngx-translate/core";

import { QuoteSaveViewComponent } from "../quote-save-view/quote-save-view.component";
import { CdkStepper } from "@angular/cdk/stepper";
import { NO_ERRORS_SCHEMA } from "@angular/core";
import { QUOTES_MOLO_MOLO_CALCULATE } from "&app/@shares/constants/molo-molo";
import { DatePipe } from "@angular/common";

describe("MoloMoloQuoteComponent", () => {
  let component: MoloMoloQuoteComponent;
  let fixture: ComponentFixture<MoloMoloQuoteComponent>;
  let formBuilder: FormBuilder;
  let translationServiceSpy: jasmine.SpyObj<TranslationService>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj("TranslationService", [
      "handleTranslation",
    ]);
    await TestBed.configureTestingModule({
      imports: [
        MatStepperModule,
        ReactiveFormsModule,
        NoopAnimationsModule,
        MatButtonModule,
        HttpClientTestingModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader, // avoids real HTTP requests
          },
        }),
      ],
      declarations: [MoloMoloQuoteComponent, QuoteSaveViewComponent],
      providers: [
        Location,
        DatePipe,
        { provide: TranslationService, useValue: spy },
        { provide: CdkStepper, useValue: {} },
        provideHttpClientTesting(),
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(MoloMoloQuoteComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);
    translationServiceSpy = TestBed.inject(
      TranslationService,
    ) as jasmine.SpyObj<TranslationService>;

    // Mock viewChildQuoteSaveViewComponent manually
    component.viewChildQuoteSaveViewComponent = TestBed.createComponent(
      QuoteSaveViewComponent,
    ).componentInstance;

    // Mock stepper
    component.myStepper = { selectedIndex: 0 } as MatStepper;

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
  });
  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should create a form with default values", () => {
    const expectedForm = {
      moloMoloQuoteCalculeForms: {
        periodicity: "",
        contractDuration: "5",
        dateEffect: "",
        option: "",
        deathBenefit: "",
        periodicPremium: "",
      },
    };

    expect(component.quoteMoloMoloForms.value).toEqual(expectedForm);
    expect(component.quoteMoloMoloForms.valid).toBeFalse();
  });

  it("should call getQuotesCalcQuoteRes and set stepper index", fakeAsync(() => {
    component.aftersubmit(QUOTES_MOLO_MOLO_CALCULATE);

    // Spy on the method
    const getQuotesSpy = spyOn(
      component.viewChildQuoteSaveViewComponent,
      "getQuotesCalcQuoteRes",
    );

    component.aftersubmit(QUOTES_MOLO_MOLO_CALCULATE);
    tick(1);

    expect(getQuotesSpy).toHaveBeenCalledWith(QUOTES_MOLO_MOLO_CALCULATE);

    tick(1); // Simulate setTimeout
    expect(component.myStepper.selectedIndex).toBe(1);
  }));

  it("should call translationService.handleTranslation and handleQuoteMoloMoloForms on ngOnInit", () => {
    // Spy on component method
    spyOn(component, "handleQuoteMoloMoloForms");

    component.ngOnInit();

    expect(translationServiceSpy.handleTranslation).toHaveBeenCalled();
    expect(component.handleQuoteMoloMoloForms).toHaveBeenCalled();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should call getQuotesCalcQuoteRes and set stepper index to 1", fakeAsync(() => {
    component.myStepper = { selectedIndex: 0 } as any;

    component.viewChildQuoteSaveViewComponent = {
      getQuotesCalcQuoteRes: jasmine.createSpy("getQuotesCalcQuoteRes"),
    } as any;

    component.aftersubmit(QUOTES_MOLO_MOLO_CALCULATE);
    tick(1); // simulate the setTimeout delay
    expect(
      component.viewChildQuoteSaveViewComponent.getQuotesCalcQuoteRes,
    ).toHaveBeenCalledWith(QUOTES_MOLO_MOLO_CALCULATE);
    expect(component.myStepper.selectedIndex).toBe(1);
  }));

  it("should handle form submission and set stepper index", () => {
    component.myStepper = { selectedIndex: 1 } as any;

    spyOn(component.viewChildQuoteSaveViewComponent, "getQuotesCalcQuoteRes");

    component.aftersubmit(QUOTES_MOLO_MOLO_CALCULATE);

    expect(
      component.viewChildQuoteSaveViewComponent.getQuotesCalcQuoteRes,
    ).toHaveBeenCalledWith(QUOTES_MOLO_MOLO_CALCULATE);
    expect(component.myStepper.selectedIndex).toBe(1);
  });
});
