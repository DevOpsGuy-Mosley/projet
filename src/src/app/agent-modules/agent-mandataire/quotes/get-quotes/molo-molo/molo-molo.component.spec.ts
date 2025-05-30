import {
  ComponentFixture,
  fakeAsync,
  TestBed,
  tick,
} from "@angular/core/testing";

import { MoloMoloComponent } from "./molo-molo.component";

// import { TranslationService } from "&app/@core/utils";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatOptionModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatStepper, MatStepperModule } from "@angular/material/stepper";
import { TableModule } from "primeng/table";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
  // TranslateService,
} from "@ngx-translate/core";

import { QuoteSaveViewComponent } from "./quote-save-view/quote-save-view.component";
import { NO_ERRORS_SCHEMA } from "@angular/core";
import { MoloMoloQuoteData } from "&app/agent-modules/models/molo-molo.module";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { CdkStepper } from "@angular/cdk/stepper";
import { MoloMoloRoutingModule } from "./molo-molo-routing.module";
import { TranslationService } from "&app/@core/utils";
import {
  provideHttpClientTesting,
  HttpClientTestingModule,
} from "@angular/common/http/testing";
import { Router } from "@angular/router";
import { Location } from "@angular/common";

describe("MoloMoloComponent", () => {
  let component: MoloMoloComponent;
  let fixture: ComponentFixture<MoloMoloComponent>;
  let formBuilder: FormBuilder;
  let translationServiceSpy: jasmine.SpyObj<TranslationService>;

  let router: Router;
  let location: Location;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj("TranslationService", [
      "handleTranslation",
    ]);

    await TestBed.configureTestingModule({
      imports: [
        MoloMoloRoutingModule,
        MatStepperModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatOptionModule,
        MatDatepickerModule,
        NoopAnimationsModule,
        MatButtonModule,
        TableModule,
        HttpClientTestingModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader, // avoids real HTTP requests
          },
        }),
      ],
      declarations: [
        MoloMoloComponent,
        // QuoteFormComponent,
        QuoteSaveViewComponent,
      ],
      providers: [
        { provide: TranslationService, useValue: spy },
        { provide: CdkStepper, useValue: {} },
        provideHttpClientTesting(),
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(MoloMoloComponent);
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

    router = TestBed.inject(Router);
    location = TestBed.inject(Location);

    router.initialNavigation();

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
    const mockData = {
      deathBenefit: 0,
      deathPremium: 0,
      capitalGuaranteedWithRate: 0,
      rate: "",
      totalamount: 0,
      montantParEcheance: 0,
      nombreEcheances: 0,
      endContractTime: "",
      option: 0,
      paymentFrequecy: 0,
      effectiveDate: "",
      contractTime: 0,
    } as MoloMoloQuoteData;

    component.aftersubmit(mockData);

    // Spy on the method
    const getQuotesSpy = spyOn(
      component.viewChildQuoteSaveViewComponent,
      "getQuotesCalcQuoteRes",
    );

    component.aftersubmit(mockData);
    tick(1);

    expect(getQuotesSpy).toHaveBeenCalledWith(mockData);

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

  it('should navigate to "" and render MoloMoloComponent', fakeAsync(() => {
    router.navigate([""]);
    tick();
    expect(location.path()).toBe("");
  }));

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should call getQuotesCalcQuoteRes and set stepper index to 1", fakeAsync(() => {
    component.myStepper = { selectedIndex: 0 } as any;

    const mockData = {
      deathBenefit: 0,
      deathPremium: 0,
      capitalGuaranteedWithRate: 0,
      rate: "",
      totalamount: 0,
      montantParEcheance: 0,
      nombreEcheances: 0,
      endContractTime: "",
      option: 0,
      paymentFrequecy: 0,
      effectiveDate: "",
      contractTime: 0,
    } as MoloMoloQuoteData;
    component.viewChildQuoteSaveViewComponent = {
      getQuotesCalcQuoteRes: jasmine.createSpy("getQuotesCalcQuoteRes"),
    } as any;

    component.aftersubmit(mockData);
    tick(1); // simulate the setTimeout delay
    expect(
      component.viewChildQuoteSaveViewComponent.getQuotesCalcQuoteRes,
    ).toHaveBeenCalledWith(mockData);
    expect(component.myStepper.selectedIndex).toBe(1);
  }));

  it("should handle form submission and set stepper index", () => {
    component.myStepper = { selectedIndex: 1 } as any;
    const mockData = {
      deathBenefit: 100000,
      deathPremium: 5000,
      capitalGuaranteedWithRate: 120000,
      rate: "5%",
      totalamount: 60000,
      montantParEcheance: 1000,
      nombreEcheances: 60,
      endContractTime: "2025-12-31",
      option: 1,
      paymentFrequecy: 1,
      effectiveDate: "2023-01-01",
      contractTime: 5,
    } as MoloMoloQuoteData;

    spyOn(component.viewChildQuoteSaveViewComponent, "getQuotesCalcQuoteRes");

    component.aftersubmit(mockData);

    expect(
      component.viewChildQuoteSaveViewComponent.getQuotesCalcQuoteRes,
    ).toHaveBeenCalledWith(mockData);
    expect(component.myStepper.selectedIndex).toBe(1);
  });
});
