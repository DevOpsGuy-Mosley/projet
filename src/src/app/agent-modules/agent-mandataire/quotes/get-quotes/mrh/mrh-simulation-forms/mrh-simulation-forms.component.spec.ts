import { ComponentFixture, TestBed } from "@angular/core/testing";

import { MrhSimulationFormsComponent } from "./mrh-simulation-forms.component";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { TranslateModule } from "@ngx-translate/core";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatSelectModule } from "@angular/material/select";
import { MatIconModule } from "@angular/material/icon";
import { By } from "@angular/platform-browser";
import { OverlayContainer } from "ngx-toastr";
import {
  DateAdapter,
  MAT_DATE_FORMATS,
  MatOptionModule,
} from "@angular/material/core";
import { HarnessLoader } from "@angular/cdk/testing";
import { TestbedHarnessEnvironment } from "@angular/cdk/testing/testbed";
import { MatSelectHarness } from "@angular/material/select/testing";
import {
  MatDatepickerInput,
  MatDatepickerModule,
} from "@angular/material/datepicker";
import { CustomDateAdapter } from "&app/@shares/mocks/CustomDateAdapterL";
import { EventEmitter } from "@angular/core";
const mockMatDatepickerInput = {
  dateInput: new EventEmitter<Date>(),
  _formatValue: jasmine.createSpy("_formatValue"),
};

xdescribe("MrhSimulationFormsComponent", () => {
  let component: MrhSimulationFormsComponent;
  let fixture: ComponentFixture<MrhSimulationFormsComponent>;
  let overlayContainer: OverlayContainer;
  let formBuilder: FormBuilder;
  let loader: HarnessLoader;
  let timeoutHandle: any;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MrhSimulationFormsComponent],
      providers: [
        { provide: OverlayContainer, useClass: OverlayContainer },
        DateAdapter,
        { provide: MAT_DATE_FORMATS, useValue: {} },
        { provide: MatDatepickerInput, useValue: mockMatDatepickerInput },
        { provide: DateAdapter, useClass: CustomDateAdapter },
      ],
      imports: [
        MatFormFieldModule,
        ReactiveFormsModule,
        MatInputModule,
        MatSelectModule,
        MatOptionModule,
        MatIconModule,
        MatDatepickerModule,
        NoopAnimationsModule,
        TranslateModule.forRoot(),
      ],
    }).compileComponents();
  });

  beforeEach(async () => {
    fixture = TestBed.createComponent(MrhSimulationFormsComponent);
    component = fixture.componentInstance;

    formBuilder = TestBed.inject(FormBuilder);
    overlayContainer = TestBed.inject(OverlayContainer);
    loader = TestbedHarnessEnvironment.loader(fixture);

    component.mrhForms = formBuilder.group({
      mrhSimulationForms: formBuilder.group({
        contractDuretion: ["", Validators.required],
        insuredQuality: ["", Validators.required],
        roomDescription: ["", Validators.required],
        floorNo: [""],
        partsNo: ["", Validators.required],
        monthlyRentOrValue: ["", Validators.required],
        totalContent: ["", Validators.required],
        allITRisks: ["", Validators.required],
        effectiveDate: ["", Validators.required],
        hasSwimming: [""],
      }),
    });

    fixture.detectChanges();
  });

  afterEach(() => {
    overlayContainer.ngOnDestroy();
    fixture.destroy();

    clearTimeout(timeoutHandle);
  });

  afterAll(() => {
    TestBed.resetTestingModule();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  xdescribe("Subscription AZ voyage test", () => {
    it("should bind the FormGroup to the form element", () => {
      const formElement = fixture.debugElement.query(
        By.css("#mrh-simulation-forms"),
      );

      expect(formElement).toBeTruthy();
      expect(component.mrhForms.get("mrhSimulationForms")).toBeTruthy();
    });

    xdescribe("should contractDuretion control", () => {
      it("should initialize  contractDuretion controls", () => {
        const formGroup = component.mrhForms.get("mrhSimulationForms");
        const contractDuretionControl = formGroup?.get("contractDuretion");

        expect(contractDuretionControl).toBeTruthy(); // Form control exists
        expect(contractDuretionControl?.valid).toBeFalse(); // Initially invalid due to required validator
      });

      it("should render translated label for contractDuretion", () => {
        const labelElement = fixture.debugElement.query(
          By.css("mat-label[for=contract-duretion]"),
        );
        expect(labelElement.nativeElement.textContent).toBe("cont_length");
      });

      // it("should mark mat-select control as invalid if required and not selected", () => {
      //   const formGroup = component.mrhForms.get("mrhSimulationForms");
      //   const contractDuretionControl = formGroup?.get("contractDuretion");
      //   expect(contractDuretionControl?.valid).toBeFalse(); // Should be invalid initially

      //   contractDuretionControl?.setValue("MONTH");
      //   expect(contractDuretionControl?.valid).toBeTrue(); // Should be valid after selection
      // });
    });

    xdescribe("should insuredQuality control", () => {
      it("should initialize  insuredQuality controls", () => {
        const formGroup = component.mrhForms.get("mrhSimulationForms");
        const insuredQualityControl = formGroup?.get("insuredQuality");

        expect(insuredQualityControl).toBeTruthy(); // Form control exists
        expect(insuredQualityControl?.valid).toBeFalse(); // Initially invalid due to required validator
      });

      it("should render translated label for insuredQuality", () => {
        const labelElement = fixture.debugElement.query(
          By.css("mat-label[for='insured-quality'"),
        );
        expect(labelElement.nativeElement.textContent).toBe("insured_quality");
      });

      // it("should mark mat-select control as invalid if required and not selected", () => {
      //   const formGroup = component.mrhForms.get("mrhSimulationForms");
      //   const insuredQualityControl = formGroup?.get("insuredQuality");
      //   expect(insuredQualityControl?.valid).toBeFalse(); // Should be invalid initially

      //   insuredQualityControl?.setValue("01");
      //   expect(insuredQualityControl?.valid).toBeTrue(); // Should be valid after selection
      // });
    });

    xdescribe("should roomDescription control", () => {
      it("should initialize  roomDescription controls", () => {
        const formGroup = component.mrhForms.get("mrhSimulationForms");
        const roomDescriptionControl = formGroup?.get("roomDescription");

        expect(roomDescriptionControl).toBeTruthy(); // Form control exists
        expect(roomDescriptionControl?.valid).toBeFalse(); // Initially invalid due to required validator
      });

      it("should render translated label for roomDescription", () => {
        const labelElement = fixture.debugElement.query(
          By.css("mat-label[for='room-description'"),
        );
        expect(labelElement.nativeElement.textContent).toBe("room_description");
      });

      it("should mark mat-select control as invalid if required and not selected", () => {
        const formGroup = component.mrhForms.get("mrhSimulationForms");
        const roomDescriptionControl = formGroup?.get("roomDescription");
        expect(roomDescriptionControl?.valid).toBeFalse(); // Should be invalid initially

        roomDescriptionControl?.setValue("Appartement");
        expect(roomDescriptionControl?.valid).toBeTrue(); // Should be valid after selection
      });
    });

    xdescribe("should partsNo control", () => {
      it("should initialize  partsNo controls", () => {
        const formGroup = component.mrhForms.get("mrhSimulationForms");
        const partsNoControl = formGroup?.get("partsNo");

        expect(partsNoControl).toBeTruthy(); // Form control exists
        expect(partsNoControl?.valid).toBeFalse(); // Initially invalid due to required validator
      });

      it("should render translated label for partsNo", () => {
        const labelElement = fixture.debugElement.query(
          By.css("mat-label[for='part-no'"),
        );
        expect(labelElement.nativeElement.textContent).toBe("parts_no");
      });

      // it("should mark mat-select control as invalid if required and not selected", () => {
      //   const formGroup = component.mrhForms.get("mrhSimulationForms");
      //   const partsNoControl = formGroup?.get("partsNo");
      //   expect(partsNoControl?.valid).toBeFalse(); // Should be invalid initially

      //   partsNoControl?.setValue(1);
      //   expect(partsNoControl?.valid).toBeTrue(); // Should be valid after selection
      // });
    });

    xdescribe("should floor no control", () => {
      it("should not display the form field when isAppartement is false", () => {
        component.isAppartement = false;
        fixture.detectChanges();

        const formField = fixture.debugElement.query(
          By.css("#floor-no-control"),
        );
        expect(formField).toBeNull();
      });

      it("should bind the input to the floorNo form control", () => {
        component.isAppartement = true;
        fixture.detectChanges();

        const input = fixture.debugElement.query(
          By.css("input[formControlName='floorNo']"),
        ).nativeElement;
        const formGroup = component.mrhForms.get("mrhSimulationForms");
        const floorNoControl = formGroup?.get("floorNo");

        expect(floorNoControl).toBeTruthy();

        input.value = "5";
        input.dispatchEvent(new Event("input"));

        expect(floorNoControl?.value).toBe("5");
      });
    });

    it("has monthly rent value input", () => {
      const productName = fixture.nativeElement as HTMLElement;
      const label = productName.querySelector(
        "mat-label[for='monthly-rent-value-label'",
      );
      const input = productName.querySelector(
        'input[formControlName="monthlyRentOrValue"]',
      );
      expect(label).toBeTruthy();
      expect(input).toBeTruthy();
      expect(label?.textContent).toContain("monthlyRent_or_value");
    });

    it("has total content input", () => {
      const productName = fixture.nativeElement as HTMLElement;
      const label = productName.querySelector(
        "mat-label[for='total-content-labe'",
      );
      const input = productName.querySelector(
        'input[formControlName="totalContent"]',
      );
      expect(label).toBeTruthy();
      expect(input).toBeTruthy();
      expect(label?.textContent).toContain("total_content");
    });

    it("has all it risks label input", () => {
      const productName = fixture.nativeElement as HTMLElement;
      const label = productName.querySelector(
        "mat-label[for='all-it-risks-label'",
      );
      const input = productName.querySelector(
        'input[formControlName="allITRisks"]',
      );
      expect(label).toBeTruthy();
      expect(input).toBeTruthy();
      expect(label?.textContent).toContain("all_it_risks");
    });

    it("has product name input", () => {
      const productName = fixture.nativeElement as HTMLElement;
      const label = productName.querySelector(
        "mat-label[for='total-content-labe'",
      );
      const input = productName.querySelector(
        'input[formControlName="totalContent"]',
      );
      expect(label).toBeTruthy();
      expect(input).toBeTruthy();
      expect(label?.textContent).toContain("total_content");
    });

    xdescribe("should testing trackby function", () => {
      it("should return the value when data is provided", () => {
        const data = { label: "MONTH", value: "MONTHLY", type: 1 };

        const trackByResult = component.contractDurationTrackBy(0, data);

        expect(trackByResult).toBe("MONTHLY");
      });

      it("should return undefined when data is null", () => {
        const trackByResult = component.contractDurationTrackBy(0, null);

        expect(trackByResult).toBeUndefined();
      });

      it("should return the value when data is provided", () => {
        const data = { label: "tenant", value: "01" };

        const trackByResult = component.insuredQualitesTrackBy(0, data);

        expect(trackByResult).toBe("01");
      });

      it("should return undefined when data is null", () => {
        const trackByResult = component.insuredQualitesTrackBy(0, null);

        expect(trackByResult).toBeUndefined();
      });

      it("should return the value when data is provided", () => {
        const data = { label: "apartment", value: "Appartement" };

        const trackByResult = component.roomDescriptionTrackBy(0, data);

        expect(trackByResult).toBe("Appartement");
      });

      it("should return undefined when data is null", () => {
        const trackByResult = component.roomDescriptionTrackBy(0, null);

        expect(trackByResult).toBeUndefined();
      });

      it("should return the value when data is provided", () => {
        const data = { label: "1", value: 1 };

        const trackByResult = component.partNoTrackBy(0, data);

        expect(trackByResult).toBe(1);
      });

      it("should return undefined when data is null", () => {
        const trackByResult = component.partNoTrackBy(0, null);

        expect(trackByResult).toBeUndefined();
      });
    });
  });

  xdescribe("buttons test", () => {
    it("should display the previous button", () => {
      const previousButton = fixture.debugElement.query(
        By.css("#btn-previous"),
      ).nativeElement;

      // Check if the button text is translated correctly
      expect(previousButton.textContent.trim()).toBe("previs"); // Assuming translation is done

      // Simulate a click event
      previousButton.click();
      fixture.detectChanges();
    });

    it("should display the next button", () => {
      const nextButton = fixture.debugElement.query(
        By.css("#btn-next"),
      ).nativeElement;

      // Check if the button text is translated correctly
      expect(nextButton.textContent.trim()).toBe("next"); // Assuming translation is done
      nextButton.click();
      fixture.detectChanges();
    });
  });

  it("should display room descriptions", async () => {
    component.roomDescriptions = [
      { label: "apartment", value: "Apartement" },
      { label: "single_groundFloor_villa", value: "single ground-floor villa" },
    ];
    fixture.detectChanges();
    await fixture.whenStable(); // Wait for async operations to complete
    fixture.detectChanges(); // Trigger change detection again

    const select = await loader.getHarness(
      MatSelectHarness.with({
        selector: '[formControlName="roomDescription"]',
      }),
    );
    await select.open();
    const options = await select.getOptions();
    expect(options.length).toBe(2);
    expect(await options[0].getText()).toContain("apartment");
    expect(await options[1].getText()).toContain("single_groundFloor_villa");
  });

  it("should display room insuredQuality", async () => {
    component.insuredQualites = [
      { label: "tenant", value: "01" },
      { label: "owner_occupier", value: "02" },
    ];
    fixture.detectChanges();
    await fixture.whenStable(); // Wait for async operations to complete
    fixture.detectChanges(); // Trigger change detection again

    const select = await loader.getHarness(
      MatSelectHarness.with({
        selector: '[formControlName="insuredQuality"]',
      }),
    );
    await select.open();
    const options = await select.getOptions();
    expect(options.length).toBe(2);
    expect(await options[0].getText()).toContain("tenant");
    expect(await options[1].getText()).toContain("owner_occupier");
  });

  it("should display contractDuretion", async () => {
    component.contractDurations = [
      { label: "MONTH", value: "MONTHLY", type: 1 },
      { label: "QUARTERLY", value: "QUARTERLY", type: 3 },
    ];
    fixture.detectChanges();
    await fixture.whenStable(); // Wait for async operations to complete
    fixture.detectChanges(); // Trigger change detection again

    const select = await loader.getHarness(
      MatSelectHarness.with({
        selector: '[formControlName="contractDuretion"]',
      }),
    );
    await select.open();
    const options = await select.getOptions();
    expect(options.length).toBe(2);
    expect(await options[0].getText()).toContain("MONTH");
    expect(await options[1].getText()).toContain("QUARTERLY");
  });

  it("should display partsNo", async () => {
    component.partsNo = [
      { label: "1", value: 1 },
      { label: "2", value: 2 },
    ];
    fixture.detectChanges();
    await fixture.whenStable(); // Wait for async operations to complete
    fixture.detectChanges(); // Trigger change detection again

    const select = await loader.getHarness(
      MatSelectHarness.with({
        selector: '[formControlName="partsNo"]',
      }),
    );
    await select.open();
    const options = await select.getOptions();
    expect(options.length).toBe(2);
    expect(await options[0].getText()).toContain("1");
    expect(await options[1].getText()).toContain("2");
  });

  xdescribe("Validation", () => {
    //   const testCase = [
    //     {
    //       field: "contractDuretion",
    //       value: "MONTHLY",
    //       error: "contract_duration_warning_message",
    //     },
    //     {
    //       field: "insuredQuality",
    //       value: "01",
    //       error: "insured_quality_warning_message",
    //     },
    //     {
    //       field: "roomDescription",
    //       value: "Appartement",
    //       error: "room_description_warning_message",
    //     },
    //     {
    //       field: "partsNo",
    //       value: "1",
    //       error: "parts_no_errors_warning_message",
    //     },
    //     {
    //       field: "allITRisks",
    //       value: "xxxxxxxx",
    //       error: "allITRisks_warning_message",
    //     },
    //     {
    //       field: "monthlyRentOrValue",
    //       value: "10000",
    //       error: "monthlyRent_or_value_warning_message",
    //     },
    //     {
    //       field: "totalContent",
    //       value: "2000000",
    //       error: "totalContent_warning_message",
    //     },
    //     // {
    //     //   field: "effectiveDate",
    //     //   value: "04/10/2024",
    //     //   error: "form_date_warning",
    //     // },
    //   ];
    //   testCase.forEach(({ field, value, error }) => {
    //     it(`should return "${error}" when ${field} is invalid and touched`, () => {
    //       const productNameControl = component.mrhForms
    //         ?.get("mrhSimulationForms")
    //         ?.get(field);
    //       // Set the control to be invalid and touched
    //       productNameControl?.setValue("");
    //       productNameControl?.markAsTouched();
    //       productNameControl?.markAsDirty();
    //       fixture.detectChanges(); // trigger change detection
    //       const formField = fixture.nativeElement as HTMLElement;
    //       const validationElement = formField.querySelector(
    //         `mat-error[data-testId="${field}-validation"]`,
    //       );
    //       expect(validationElement?.textContent.trim()).toBe(error);
    //     });
    //     it(`should return undefined when ${field} is valid`, () => {
    //       const input = component.mrhForms
    //         ?.get("mrhSimulationForms")
    //         ?.get(`${field}`);
    //       // Set the control to be valid
    //       input?.setValue(value);
    //       input?.markAsTouched();
    //       input?.markAsDirty();
    //       fixture.detectChanges(); // trigger change detection
    //       const formField = fixture.nativeElement as HTMLElement;
    //       const validationElement = formField.querySelector(
    //         `mat-error[data-testId="${field}-validation"]`,
    //       );
    //       expect(validationElement?.textContent).toBeUndefined();
    //     });
    //   });
  });

  it('should set Validators.required if roomDescription is "Appartement"', () => {
    const roomDescriptionControl = component.mrhForms.get(
      "mrhSimulationForms.roomDescription",
    );
    const floorNoControl = component.mrhForms.get("mrhSimulationForms.floorNo");

    roomDescriptionControl.setValue("Appartement");
    component.ngAfterViewInit();

    expect(floorNoControl.hasValidator(Validators.required)).toBeTrue();
  });

  // it('should remove Validators.required if roomDescription is not "Appartement"', () => {
  //   const roomDescriptionControl = component.mrhForms.get(
  //     "mrhSimulationForms.roomDescription",
  //   );
  //   const floorNoControl = component.mrhForms.get("mrhSimulationForms.floorNo");

  //   roomDescriptionControl.setValue("single ground-floor villa");
  //   component.ngAfterViewInit();

  //   expect(floorNoControl.hasValidator(Validators.required)).toBeFalse();
  // });

  it("has date paymnt input", () => {
    const effectiveDateField = fixture.nativeElement as HTMLElement;
    const label = effectiveDateField.querySelector(
      "mat-label[for=effectiveDateLabel",
    );
    const input = effectiveDateField.querySelector(
      'input[formControlName="effectiveDate"]',
    );
    expect(label).toBeTruthy();
    expect(input).toBeTruthy();
    expect(label?.textContent).toContain("contbn_date");
  });
});
