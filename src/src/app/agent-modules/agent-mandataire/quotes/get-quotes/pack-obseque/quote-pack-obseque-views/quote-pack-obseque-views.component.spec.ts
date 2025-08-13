import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuotePackObsequeViewsComponent } from "./quote-pack-obseque-views.component";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { PACK_OBSEQUE_OPTIONS } from "&app/@shares/constants/molo-molo";
import { TranslateModule } from "@ngx-translate/core";
import { MatRadioModule } from "@angular/material/radio";
import { Injectable, NO_ERRORS_SCHEMA } from "@angular/core";
import { By } from "@angular/platform-browser";
import { CommonModule, DatePipe } from "@angular/common";
import { MatStepperModule } from "@angular/material/stepper";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { QuoteCalculeFormsData } from "&app/agent-modules/models/pack-obseque.module";
import { CdkStepper } from "@angular/cdk/stepper";

@Injectable()
class MockCdkStepper {}

describe("QuotePackObsequeViewsComponent", () => {
  let component: QuotePackObsequeViewsComponent;
  let fixture: ComponentFixture<QuotePackObsequeViewsComponent>;
  let formBuilder: FormBuilder;
  let validateDateOfBirthService: jasmine.SpyObj<ValidateDateOfBirthService>;

  beforeEach(async () => {
    const validateDateOfBirthServiceSpy = jasmine.createSpyObj(
      "ValidateDateOfBirthService",
      ["getAge"],
    );
    await TestBed.configureTestingModule({
      imports: [
        QuotePackObsequeViewsComponent,
        MatRadioModule,
        CommonModule,
        MatStepperModule,
        ReactiveFormsModule,
        TranslateModule.forRoot({}),
      ],
      providers: [
        DatePipe,
        FormBuilder,
        { provide: CdkStepper, useClass: MockCdkStepper },
        {
          provide: ValidateDateOfBirthService,
          useValue: validateDateOfBirthServiceSpy,
        },
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(QuotePackObsequeViewsComponent);
    component = fixture.componentInstance;

    formBuilder = TestBed.inject(FormBuilder);

    validateDateOfBirthService = TestBed.inject(
      ValidateDateOfBirthService,
    ) as jasmine.SpyObj<ValidateDateOfBirthService>;

    component.quotePackObsequeForms = formBuilder.group({
      quoteCalculeForms: formBuilder.group({
        periodicity: ["", Validators.required],
        dateOfBirthInsured: [new Date(), Validators.required],
        dateEffect: [new Date(), Validators.required],
        insuredpersonsNumber: [0, Validators.required],
        dateOfBirthSpouse: [new Date()],
        hasAddSpouse: ["", Validators.required],
      }),
      quoteSaveForms: formBuilder.group({
        formulaOption: [PACK_OBSEQUE_OPTIONS[1], Validators.required],
      }),
    });

    component.options = PACK_OBSEQUE_OPTIONS;

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should call onOptionSelected and update selectedOption", () => {
    const option = PACK_OBSEQUE_OPTIONS[0];
    component.onOptionSelected(option);
    expect(component.selectedOption).toBe(1);
  });

  it("should update selectedOption when radio button is clicked", () => {
    const radioButtons = fixture.debugElement.queryAll(
      By.css("mat-radio-button"),
    );
    expect(radioButtons.length).toBe(3);

    // Trigger change event on first radio button
    radioButtons[0].triggerEventHandler("change", null);
    fixture.detectChanges();

    expect(component.selectedOption).toBe(1);
  });

  it("should display formatted currency from service", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("1 000 000 F CFA");
    expect(compiled.textContent).toContain("23 360 F CFA");
  });

  it("should populate quoteCalcule with transformed values", () => {
    const mockFormData: QuoteCalculeFormsData = {
      periodicity: "monthly",
      dateOfBirthInsured: new Date("1990-01-01"),
      dateEffect: new Date("2025-08-15"),
      insuredpersonsNumber: 5,
      dateOfBirthSpouse: new Date("1992-02-02"),
      hasAddSpouse: "OUI",
    };

    component.handledQuoteInfo(mockFormData);

    expect(validateDateOfBirthService.getAge).toHaveBeenCalledWith(
      new Date("1990-01-01"),
    );
    expect(validateDateOfBirthService.getAge).toHaveBeenCalledWith(
      new Date("1992-02-02"),
    );
  });
});
