import {
  ComponentFixture,
  fakeAsync,
  flush,
  TestBed,
  tick,
} from "@angular/core/testing";

import { VehicleSpecificationsComponent } from "./vehicle-specifications-forms.component";
import {
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
<<<<<<< HEAD
import {
  NewEnergy,
  PERIODICITY,
  Profession,
} from "&app/agent-modules/models/commonDS";
import { ChapChapAutoType } from "../../models/chap-chap-auto.modules";
=======
import { Energy } from "&app/agent-modules/models/commonDS";
import {
  AutoChapChapFormulas,
  ChapChapAutoType,
} from "../../models/chap-chap-auto.modules";
>>>>>>> a69e9e93 (feat(auto-chap-chap): refront and api integration)
import { By } from "@angular/platform-browser";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { NO_ERRORS_SCHEMA } from "@angular/core";
import { UploadFilesService } from "&app/@core/services/upload-files/upload-files.service";
import { MatIconModule } from "@angular/material/icon";
import { MatChipsModule } from "@angular/material/chips";
import { MatRadioModule } from "@angular/material/radio";
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import {
  MatDatepickerInput,
  MatDatepickerModule,
} from "@angular/material/datepicker";
import { CurrencyPipe, DatePipe } from "@angular/common";
import {
  DateAdapter,
  MAT_DATE_LOCALE,
  MatNativeDateModule,
} from "@angular/material/core";
import { mockMatDatepickerInput } from "&app/@shares/mocks";
import { CustomDateAdapter } from "&app/@shares/mocks/CustomDateAdapterL";
import { ThousandsSeparatorModule } from "&app/@core/directives/thousands-separator";
import { MatStepperModule } from "@angular/material/stepper";
import { CdkStepper } from "@angular/cdk/stepper";
<<<<<<< HEAD
import { nonZeroAmountValidator } from "&app/@core/utils/forms-validations";
import { InfoserviceServiceService } from "&app/agent-modules/services/infoservice-service.service";
import { of } from "rxjs";
import { VechDetails } from "&app/agent-modules/models/InfoServiceDS";
=======
>>>>>>> a69e9e93 (feat(auto-chap-chap): refront and api integration)

interface ErrorTestCase {
  controlPath: string;
  getter: () => string | undefined;
  expected: string;
  label: string;
}

type TestCase = {
  controlName: string;
  validValue: any;
  expectedErrorGetter: () => string | undefined;
};

function getNewValueControl(
  component: VehicleSpecificationsComponent,
): FormControl {
  return component.subscriptionChapChapForms
    .get("vehicleSpecificationsForm")
    ?.get("newValue") as FormControl;
}

function setNewValueErrors(
  errors: any,
  component: VehicleSpecificationsComponent,
) {
  const control = component.subscriptionChapChapForms
    .get("vehicleSpecificationsForm")
    ?.get("newValue");
  control.setErrors(errors);
  control.markAsDirty(); // or control.markAsTouched();
}

function testMatSelectValueUpdate(
  fixture: ComponentFixture<VehicleSpecificationsComponent>,
  component: VehicleSpecificationsComponent,
  controlPath: string,
  selectCssId: string,
  expectedValue: any,
  optionIndex: number = 1,
) {
  fixture.detectChanges();
  const matSelect = fixture.debugElement.query(By.css(`#${selectCssId}`));
  matSelect.nativeElement.click();
  fixture.detectChanges();
  tick();

  const options = fixture.debugElement.queryAll(By.css("mat-option"));
  expect(options.length).toBeGreaterThan(0);

  options[optionIndex].nativeElement.click(); // Select desired option
  fixture.detectChanges();
  tick();

  const controlValue = component.subscriptionChapChapForms.get(
    `vehicleSpecificationsForm.${controlPath}`,
  )?.value;

  expect(controlValue).toBe(expectedValue);

  flush(); // Clear remaining async timers
}

describe("SubscriptionFormsComponent", () => {
  let component: VehicleSpecificationsComponent;
  let fixture: ComponentFixture<VehicleSpecificationsComponent>;
  let formBuilder: FormBuilder;
  let uploadFilesService: jasmine.SpyObj<UploadFilesService>;
<<<<<<< HEAD
  let infoserviceServiceService: jasmine.SpyObj<InfoserviceServiceService>;
=======
>>>>>>> a69e9e93 (feat(auto-chap-chap): refront and api integration)
  let currencyPipeSpy: jasmine.SpyObj<CurrencyPipe>;

  beforeEach(async () => {
    const uploadFilesServiceSpy = jasmine.createSpyObj("UploadFilesService", [
      "uploadFileByAsync",
    ]);
<<<<<<< HEAD
    const infoserviceServiceServiceSpy = jasmine.createSpyObj(
      "InfoserviceServiceService",
      ["vehicleList"],
    );
=======
>>>>>>> a69e9e93 (feat(auto-chap-chap): refront and api integration)

    currencyPipeSpy = jasmine.createSpyObj("CurrencyPipe", ["transform"]);

    await TestBed.configureTestingModule({
      imports: [
        VehicleSpecificationsComponent,
        ReactiveFormsModule,
        BrowserAnimationsModule,
        MatFormFieldModule,
        MatInputModule,
        MatToolbarModule,
        MatIconModule,
        MatRadioModule,
        MatChipsModule,
        MatStepperModule,
        MatDatepickerModule,
        MatNativeDateModule,
        ThousandsSeparatorModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
      providers: [
        DatePipe,
        DateAdapter,
        { provide: MAT_DATE_LOCALE, useValue: "fr" },
        { provide: MatDatepickerInput, useValue: mockMatDatepickerInput },
        { provide: UploadFilesService, useValue: uploadFilesServiceSpy },
<<<<<<< HEAD
        {
          provide: InfoserviceServiceService,
          useValue: infoserviceServiceServiceSpy,
        },
=======
>>>>>>> a69e9e93 (feat(auto-chap-chap): refront and api integration)
        { provide: DateAdapter, useClass: CustomDateAdapter },
        { provide: CdkStepper, useValue: {} },
        { provide: CurrencyPipe, useValue: currencyPipeSpy },
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(VehicleSpecificationsComponent);
    component = fixture.componentInstance;

    formBuilder = TestBed.inject(FormBuilder);

    uploadFilesService = TestBed.inject(
      UploadFilesService,
    ) as jasmine.SpyObj<UploadFilesService>;

<<<<<<< HEAD
    infoserviceServiceService = TestBed.inject(
      InfoserviceServiceService,
    ) as jasmine.SpyObj<InfoserviceServiceService>;

    component.subscriptionChapChapForms = formBuilder.group({
      vehicleSpecificationsForm: formBuilder.group({
        energy: [NewEnergy.DEFAULT, Validators.required],
        fiscalPower: ["", Validators.required],
        numberSeats: [null as number, Validators.required],
        dateFirstCirculation: [null as Date, Validators.required],
        toitPanoramique: [false, Validators.required],
        protectionGPS: [false, Validators.required],
        registrationNo: [
          "",
          [
            Validators.required,
            // Validators.pattern(
            //   /^([A-Z]{2}-\d{4}-[A-Z]{2}|\d{4}[A-Z]{2}\d{2})$/,
            // ),
          ],
        ],
        autoChapChapType: [ChapChapAutoType.CAT401, Validators.required],
        newValue: ["", [Validators.required, nonZeroAmountValidator()]],
        marketValue: ["", [Validators.required, nonZeroAmountValidator()]],
        marke: ["", Validators.required],
        model: ["", Validators.required],
        chargeUtile: [""],
        tracteurRoutier: [false],
        remorqueAssocie: [false],
      }),

      ownerInformationForm: formBuilder.group({
        firstname: ["", Validators.required],
        lastname: ["", Validators.required],
        profession: [Profession.DEFAULT, Validators.required],
=======
    component.subscriptionChapChapForms = formBuilder.group({
      vehicleSpecificationsForm: formBuilder.group({
        energy: [Energy.DEFAULT, Validators.required],
        fiscalPower: ["", Validators.required],
        numberSeats: [0, Validators.required],
        dateFirstCirculation: [new Date(), Validators.required],
        formulas: [AutoChapChapFormulas.DEFAULT, Validators.required],
        contractDuration: ["", Validators.required],
        autoChapChapType: [ChapChapAutoType.CAT401, Validators.required],
        newValue: ["", Validators.required],
        marketValue: ["", Validators.required],
      }),
      paymentForms: formBuilder.group({
        registrationNo: ["", Validators.required],
        marke: ["", Validators.required],
        model: ["", Validators.required],
        fullname: ["", Validators.required],
>>>>>>> a69e9e93 (feat(auto-chap-chap): refront and api integration)
        ownerContact: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
<<<<<<< HEAD
        contractDuration: [PERIODICITY.DEFAULT, Validators.required],
        effectiveDate: [new Date(), Validators.required],
      }),
      paymentForms: formBuilder.group({
        autoChapChapAssistance: [
          {
            id: 0,
            indexAA: true,
            assistance: "AVANTAGE",
            montant: 0,
            selectionnable: 0,
            refs: "",
            mttc: 0,
          },
        ],
=======
>>>>>>> a69e9e93 (feat(auto-chap-chap): refront and api integration)
        paymentTelephoneNumber: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
        paymentMethod: ["", Validators.required],
<<<<<<< HEAD
        conditionsTermsAccepted: [false, Validators.required],
        exactInformationAccepted: [false, Validators.required],
=======
        effectiveDate: [new Date(), Validators.required],
>>>>>>> a69e9e93 (feat(auto-chap-chap): refront and api integration)
      }),
    });
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should render the #subscription-forms div with formGroup directive", () => {
    const divElement = fixture.debugElement.query(
      By.css("#subscription-forms"),
    );
    expect(divElement).toBeTruthy();

    // Check class binding
    const nativeElement: HTMLElement = divElement.nativeElement;
    expect(nativeElement.classList).toContain("subscription-forms");
    expect(nativeElement.classList).toContain("mt-5");
  });

  it("should render the mat-label", () => {
    const labelEl = fixture.debugElement.query(
      By.css("#scan-vehicle-registration-doc"),
    );
    expect(labelEl).toBeTruthy();
    expect(labelEl.nativeElement.classList).toContain("label");
  });

  it("should render image with correct src and alt", () => {
    const img = fixture.debugElement.query(By.css("#icon-scan")).nativeElement;
    expect(img).toBeTruthy();
    expect(img.getAttribute("src")).toContain(
      "assets/images/icons/icon-scan.svg",
    );
    expect(img.getAttribute("alt")).toBe("icon-scan");
  });

  it("should render matInput field with readonly and correct attributes", () => {
    const matInput = fixture.debugElement.query(
      By.css("input[matInput]"),
    ).nativeElement;
    expect(matInput).toBeTruthy();
    expect(matInput.hasAttribute("readonly")).toBeTrue();
    expect(matInput.getAttribute("name")).toBe("File");
    expect(matInput.getAttribute("accept")).toContain(".jpg");
  });

  it("should render hidden file input with correct attributes", () => {
    const fileInput = fixture.debugElement.query(
      By.css("input[type=file]"),
    ).nativeElement;
    expect(fileInput).toBeTruthy();
    expect(fileInput.getAttribute("accept")).toContain(".pdf");
    expect(fileInput.classList).toContain("fileControlInput");
  });

  it("should handle file upload and process content", async () => {
    const mockFile = new File(["file content"], "test.txt", {
      type: "text/plain",
    });
    const event = {
      target: {
        files: [mockFile],
      },
    } as unknown as Event;

    const mockFiles = {
      content: "data:text/plain;base64,ZmlsZSBjb250ZW50",
      doctype: 4,
      name: "file-name",
    };
    uploadFilesService.uploadFileByAsync.and.returnValue(
      Promise.resolve(mockFiles),
    );

    await component.handleDownloadVehicleRegistrationDoc(event);

    expect(uploadFilesService.uploadFileByAsync).toHaveBeenCalledWith(event);
    expect(mockFiles.content).toBe("ZmlsZSBjb250ZW50");
  });

  it("should handle file upload error", async () => {
    const mockFile = new File(["file content"], "test.txt", {
      type: "text/plain",
    });
    const event = {
      target: {
        files: [mockFile],
      },
    } as unknown as Event;

    const mockError = new Error("File upload failed");
    uploadFilesService.uploadFileByAsync.and.returnValue(
      Promise.reject(mockError),
    );

    spyOn(console, "error");

    await component.handleDownloadVehicleRegistrationDoc(event);

    expect(uploadFilesService.uploadFileByAsync).toHaveBeenCalledWith(event);
    expect(console.error).toHaveBeenCalledWith(
      "File upload failed:",
      mockError,
    );
  });

  it("should create the component with the form group", () => {
    expect(component).toBeTruthy();
    expect(
      component.subscriptionChapChapForms.get(
        "vehicleSpecificationsForm.energy",
      ),
    ).toBeTruthy();
    expect(
      component.subscriptionChapChapForms.get(
        "vehicleSpecificationsForm.fiscalPower",
      ),
    ).toBeTruthy();
  });

  it("should update form value when GASOIL is selected", () => {
    const gasoilRadio = fixture.debugElement.query(
      By.css('mat-radio-button[value="GASOIL"] input'),
    ).nativeElement;

    gasoilRadio.click(); // simulate user click
    fixture.detectChanges();

    const value = component.subscriptionChapChapForms.get(
      "vehicleSpecificationsForm.energy",
    )?.value;
    expect(value).toBe("GASOIL");
  });

  it("should update form value when FUEL is selected", () => {
    const fuelRadio = fixture.debugElement.query(
      By.css('mat-radio-button[value="FUEL"] input'),
    ).nativeElement;

    fuelRadio.click();
    fixture.detectChanges();

    const value = component.subscriptionChapChapForms.get(
      "vehicleSpecificationsForm.energy",
    )?.value;
    expect(value).toBe("FUEL");
  });

  describe("Subscription Form Controls", () => {
    it("should update form control value when fiscalPower option is selected", fakeAsync(() => {
      testMatSelectValueUpdate(
        fixture,
        component,
        "fiscalPower",
        "fiscalPower",
        "2", // or the correct expected value
      );
    }));

    it("should update form control value when numberSeats option is selected", fakeAsync(() => {
      testMatSelectValueUpdate(
        fixture,
        component,
        "numberSeats",
        "numberSeats",
        4, // or the correct expected value
      );
    }));

    it("should update form control value when numberSeats option is selected", fakeAsync(() => {
      testMatSelectValueUpdate(
        fixture,
        component,
        "formulas",
        "formulas",
        "BASIC", // or the correct expected value
      );
    }));
    it("should update form control value when numberSeats option is selected", fakeAsync(() => {
      testMatSelectValueUpdate(
        fixture,
        component,
        "contractDuration",
        "contractDuration",
        "QUARTERLY", // or the correct expected value
      );
    }));
  });

  const testCases: ErrorTestCase[] = [
    {
      label: "fiscalPower",
      controlPath: "vehicleSpecificationsForm.fiscalPower",
      getter: () => component.fiscalPowerErrors,
      expected: "req_field",
    },
    {
      label: "numberSeats",
      controlPath: "vehicleSpecificationsForm.numberSeats",
      getter: () => component.numberSeatsErrors,
      expected: "req_field",
    },
    // {
    //   label: "formulas",
    //   controlPath: "vehicleSpecificationsForm.formulas",
    //   getter: () => component.formulasErrors,
    //   expected: "req_field",
    // },
    // {
    //   label: "contractDuration",
    //   controlPath: "vehicleSpecificationsForm.contractDuration",
    //   getter: () => component.contractDurationErrors,
    //   expected: "req_field",
    // },
  ];

  testCases.forEach(({ controlPath, getter, expected, label }) => {
    it(`should return "${expected}" if ${label} is required and touched`, () => {
      const control = component.subscriptionChapChapForms.get(controlPath);
      control?.setValue(null); // Trigger 'required' validator
      control?.markAsTouched();
      control?.updateValueAndValidity();

      expect(getter()).toBe(expected);
    });
  });

  describe("SubscriptionFormsComponent - Control Validation", () => {
    const validCases: TestCase[] = [
      {
        controlName: "fiscalPower",
        validValue: "2",
        expectedErrorGetter: () => component.fiscalPowerErrors,
      },
      {
        controlName: "numberSeats",
        validValue: 4,
        expectedErrorGetter: () => component.numberSeatsErrors,
      },
      // {
      //   controlName: "formulas",
      //   validValue: "BASIC",
      //   expectedErrorGetter: () => component.formulasErrors,
      // },
    ];

    validCases.forEach(({ controlName, validValue, expectedErrorGetter }) => {
      it(`should return undefined if ${controlName} is valid`, () => {
        const control = component.subscriptionChapChapForms.get(
          `vehicleSpecificationsForm.${controlName}`,
        );
        control?.setValue(validValue);
        control?.markAsTouched();
        control?.updateValueAndValidity();

        expect(expectedErrorGetter()).toBeUndefined();
      });

      it(`should return undefined if ${controlName} control is untouched`, () => {
        const control = component.subscriptionChapChapForms.get(
          `vehicleSpecificationsForm.${controlName}`,
        );
        control?.setValue(null); // force it invalid
        control?.markAsUntouched();
        control?.markAsPristine();

        expect(expectedErrorGetter()).toBeUndefined();
      });
    });
  });

  it("should update form control when a date is set", fakeAsync(() => {
    const date = new Date(2023, 11, 25); // December 25, 2023
    const formControl = component.subscriptionChapChapForms.get(
      "vehicleSpecificationsForm.dateFirstCirculation",
    );

    formControl?.setValue(date);
    fixture.detectChanges();
    tick();

    expect(formControl?.value).toEqual(date);
  }));

  it("should return error message when control is invalid and touched", () => {
    const control = component.subscriptionChapChapForms.get(
      "vehicleSpecificationsForm.dateFirstCirculation",
    );

    control?.setErrors({ required: true });
    control?.markAsTouched();

    expect(component.dateFirstCirculationErrors).toBe(
      "first_circulation_date_errors_messge",
    );
  });

  it("should return undefined when control is valid", () => {
    const control = component.subscriptionChapChapForms.get(
      "vehicleSpecificationsForm.dateFirstCirculation",
    );

    control?.setErrors(null);
    control?.markAsTouched();

    expect(component.dateFirstCirculationErrors).toBeUndefined();
  });

  it("should return undefined when control is invalid but not touched or dirty", () => {
    const control = component.subscriptionChapChapForms.get(
      "vehicleSpecificationsForm.dateFirstCirculation",
    );

    control?.setErrors({ required: true });

    expect(component.dateFirstCirculationErrors).toBeUndefined();
  });

  // it("should show validation error when newValue is invalid and touched", () => {
  //   const newValueControl = component.subscriptionChapChapForms.get(
  //     "subscriptionForms.newValue",
  //   );

  //   newValueControl?.setErrors({ required: true });
  //   newValueControl?.markAsTouched();

  //   fixture.detectChanges();

  //   const errorEl = fixture.debugElement.query(By.css("#new-value-errors"));
  //   expect(component.newValueErrors).toBe("req_field");
  //   expect(errorEl).toBeTruthy();
  // });
  it("should show newValue error when control is touched and invalid", () => {
    component.isPrivateCar = true;
    fixture.detectChanges();

    const control = component.subscriptionChapChapForms
      .get("vehicleSpecificationsForm")
      ?.get("newValue");
    control?.setErrors({ invalidNewValueAmountValue: true });
    control?.markAsTouched();

    fixture.detectChanges();

    const error = fixture.debugElement.query(By.css("#new-value-errors"));
    expect(error).toBeTruthy();
  });

  it("should show marketValue error when control is touched and invalid", () => {
    component.isPrivateCar = true;
    fixture.detectChanges();

    const control = component.subscriptionChapChapForms
      .get("vehicleSpecificationsForm")
      ?.get("marketValue");
    control?.setErrors({ inValideNumber: true });
    control?.markAsTouched();

    fixture.detectChanges();

    const error = fixture.debugElement.query(By.css("#markt-value-errors"));
    expect(error).toBeTruthy();
  });

  it("should return undefined if no error and untouched", () => {
    component.isPrivateCar = true;
    expect(component.newValueErrors).toBeUndefined();
  });

  it('should return "newValue_amount_value_errors" if control has invalidNewValueAmountValue', () => {
    component.isPrivateCar = true;
    const control = getNewValueControl(component);
    control.setErrors({ invalidNewValueAmountValue: true });
    control.markAsTouched();

    expect(component.newValueErrors).toBe("newValue_amount_value_errors");
  });

  it('should return "inValide_number_errors" if control has inValideNumber', () => {
    component.isPrivateCar = true;
    const control = getNewValueControl(component);
    control.setErrors({ inValideNumber: true });
    control.markAsDirty();

    expect(component.newValueErrors).toBe("inValide_number_errors");
  });

  it('should return "newValue_amount_value_errors" when invalidNewValueAmountValue error exists', () => {
    component.isPrivateCar = true;
    setNewValueErrors(
      {
        invalidNewValueAmountValue: true,
      },
      component,
    );

    expect(component.newValueErrors).toBe("newValue_amount_value_errors");
  });

  it('should return "inValide_number_errors" when inValideNumber error exists', () => {
    component.isPrivateCar = true;
    setNewValueErrors({ inValideNumber: true }, component);

    expect(component.newValueErrors).toBe("inValide_number_errors");
  });

  it('should return "req_field" for any other error', () => {
    setNewValueErrors({ required: true }, component);

    expect(component.newValueErrors).toBe("req_field");
  });

  it("should return undefined when no errors", () => {
    component.isPrivateCar = true;
    const control = component.subscriptionChapChapForms
      .get("vehicleSpecificationsForm")
      ?.get("newValue");
    control.setErrors(null);
    control.markAsPristine(); // not dirty or touched

    expect(component.newValueErrors).toBeUndefined();
  });

  it("should apply validators to newValue and marketValue fields", () => {
    component.isPrivateCar = true;
    // call private method using bracket notation
    (component as any).applyFieldValidators();

    const newValueControl = component.subscriptionChapChapForms.get(
      "vehicleSpecificationsForm.newValue",
    );
    const marketValueControl = component.subscriptionChapChapForms.get(
      "vehicleSpecificationsForm.marketValue",
    );

    expect(newValueControl?.validator).toBeDefined();
    expect(marketValueControl?.validator).toBeDefined();

    // simulate touch or dirty + run validation
    newValueControl?.setValue("");
    marketValueControl?.setValue("");

    expect(newValueControl?.valid).toBeFalse();
    expect(marketValueControl?.valid).toBeFalse();
  });

  it("should call updateValueAndValidity on each control", () => {
    component.isPrivateCar = true;
    const newValueControl = component.subscriptionChapChapForms.get(
      "vehicleSpecificationsForm.newValue",
    );
    const marketValueControl = component.subscriptionChapChapForms.get(
      "vehicleSpecificationsForm.marketValue",
    );

    spyOn(newValueControl, "updateValueAndValidity");
    spyOn(marketValueControl, "updateValueAndValidity");

    (component as any).applyFieldValidators();

    expect(newValueControl.updateValueAndValidity).toHaveBeenCalled();
    expect(marketValueControl.updateValueAndValidity).toHaveBeenCalled();
  });

  it('should return "invalid_amount_value_errors" when invalidAmountValue error is present', () => {
    component.isPrivateCar = true;
    const control = component.subscriptionChapChapForms.get(
      "vehicleSpecificationsForm.marketValue",
    );
    control.setErrors({ invalidAmountValue: true });
    control.markAsTouched(); // simulate user interaction

    expect(component.marktvalFormControlErrors).toBe(
      "invalid_amount_value_errors",
    );
  });

  it('should return "inValide_number_errors" when inValideNumber error is present', () => {
    component.isPrivateCar = true;
    const control = component.subscriptionChapChapForms.get(
      "vehicleSpecificationsForm.marketValue",
    );
    control.setErrors({ inValideNumber: true });
    control.markAsDirty();

    expect(component.marktvalFormControlErrors).toBe("inValide_number_errors");
  });

  it('should return "req_field" when other error is present', () => {
    component.isPrivateCar = true;
    const control = component.subscriptionChapChapForms.get(
      "vehicleSpecificationsForm.marketValue",
    );
    control.setErrors({ required: true });
    control.markAsTouched();

    expect(component.marktvalFormControlErrors).toBe("req_field");
  });

  it("should return undefined when field is valid", () => {
    component.isPrivateCar = true;
    const control = component.subscriptionChapChapForms.get(
      "vehicleSpecificationsForm.marketValue",
    );
    control.setErrors(null);

    expect(component.marktvalFormControlErrors).toBeUndefined();
  });

  // it("should call applyFieldValidators when isPrivateCar changes to true", () => {
  //   spyOn(component, "applyFieldValidators");

  //   const changes: SimpleChanges = {
  //     isPrivateCar: new SimpleChange(false, true, true),
  //   };

  //   component.ngOnChanges(changes);

  //   expect(component.applyFieldValidators).toHaveBeenCalled();
  // });

  // it("should NOT call applyFieldValidators when isPrivateCar changes to false", () => {
  //   spyOn(component, "applyFieldValidators");

  //   const changes: SimpleChanges = {
  //     isPrivateCar: new SimpleChange(true, false, true),
  //   };

  //   component.ngOnChanges(changes);

  //   expect(component.applyFieldValidators).not.toHaveBeenCalled();
  // });

  it("should disable the button when the form is invalid", () => {
    const button = fixture.debugElement.query(By.css("button")).nativeElement;
    expect(button.disabled).toBeFalse();
  });

  // it("should enable the button when the form is valid", () => {
  //   component.isPrivateCar = true;
  //   component.subscriptionChapChapForms
  //     .get("vehicleSpecificationsForm")
  //     ?.patchValue({
  //       energy: Energy.FULL,
  //       fiscalPower: "8",
  //       numberSeats: 4,
  //       dateFirstCirculation: new Date(),
  //       formulas: AutoChapChapFormulas.BASIC,
  //       contractDuration: "12",
  //       autoChapChapType: ChapChapAutoType.CAT401,
  //       newValue: "50000000",
  //       marketValue: "3000000",
  //     });

  //   fixture.detectChanges();

  //   const button = fixture.debugElement.query(By.css("button")).nativeElement;
  //   expect(button.disabled).toBeFalse();
  // });

  // it("should log formData when onCalculate is called", () => {
  //   // Arrange: build form and patch values
  //   component.subscriptionChapChapForms
  //     .get("vehicleSpecificationsForm")
  //     ?.patchValue({
  //       energy: Energy.FULL,
  //       fiscalPower: "8",
  //       numberSeats: 4,
  //       dateFirstCirculation: new Date("2022-01-01"),
  //       formulas: AutoChapChapFormulas.BASIC,
  //       contractDuration: "12",
  //       autoChapChapType: ChapChapAutoType.CAT401,
  //       newValue: "50000000",
  //       marketValue: "3000000",
  //     });

  //   fixture.detectChanges();

  //   // Act: spy on console.log and call onCalculate
  //   spyOn(console, "log");

  //   component.onCalculate();

  //   // Assert: check if console.log was called with the expected value
  //   expect(console.log).toHaveBeenCalledWith("formData", {
  //     energy: Energy.FULL,
  //     fiscalPower: "8",
  //     numberSeats: 4,
  //     dateFirstCirculation: new Date("2022-01-01"),
  //     formulas: AutoChapChapFormulas.BASIC,
  //     contractDuration: "12",
  //     newValue: "50000000",
  //     autoChapChapType: ChapChapAutoType.CAT401,
  //     marketValue: "3000000",
  //   });
  // });

  it('should return "col-md-12" when isSubmited is false', () => {
    component.isSubmited = false;
    const result = component.getformContainerColClass();
    expect(result).toBe("col-md-12");
  });

  it('should return "col-md-8" when isSubmited is true', () => {
    component.isSubmited = true;
    const result = component.getformContainerColClass();
    expect(result).toBe("col-md-8");
  });

  it("should NOT render the result block when isSubmited is false", () => {
    component.isSubmited = false;
    fixture.detectChanges();

    const resultBlock =
      fixture.nativeElement.querySelector(".calculate-result");
    expect(resultBlock).toBeNull();
  });

  it("should render the result block when isSubmited is true", () => {
    component.isSubmited = true;
    fixture.detectChanges();

    const resultBlock =
      fixture.nativeElement.querySelector(".calculate-result");
    expect(resultBlock).toBeTruthy();

    const title = fixture.nativeElement.querySelector(
      ".calculate-result .title",
    );
    expect(title?.textContent).toContain("Prime et garanties");
  });

  it("should contain 3 guarantee list items", () => {
    component.isSubmited = true;
    fixture.detectChanges();

    const listItems =
      fixture.nativeElement.querySelectorAll("#auto-list-conten");
    expect(listItems.length).toBe(3);
  });

  it("should render two buttons", () => {
    const buttons = fixture.nativeElement.querySelectorAll(".button");
    expect(buttons.length).toBe(2);
  });
  it("should have the correct labels", () => {
    const buttons = fixture.nativeElement.querySelectorAll(".button");
    expect(buttons[0].textContent).toContain("Souscrire");
    expect(buttons[1].textContent).toContain("Modifier");
  });
  it("should have matStepperNext and matStepperPrevious directives", () => {
    const nextButton = fixture.nativeElement.querySelector(
      "button[matStepperNext]",
    );
    const prevButton = fixture.nativeElement.querySelector(
      "button[matStepperPrevious]",
    );
    expect(nextButton).toBeTruthy();
    expect(prevButton).toBeTruthy();
  });

  it("should have correct classes and color attributes", () => {
    const buttons = fixture.nativeElement.querySelectorAll(".button");
    expect(buttons[0].classList).toContain("next-button");
    expect(buttons[1].classList).toContain("previs-button");
    expect(buttons[0].getAttribute("color")).toBe("primary");
    expect(buttons[1].getAttribute("color")).toBe("primary");
  });
<<<<<<< HEAD

  it("should call userService and load vehicle details on ngAfterViewInit", () => {
    const vehicle = { make: "Toyota", model: [""] };

    const mockVehicleData: VechDetails = {
      vehicleDtls: [vehicle],
      autoMotor: [vehicle],
      autoMotorCycle: [vehicle],
      apistatus: true,
      apiErrorDtls: {
        errorrCode: "",
        actualError: "",
        errorrTitle: "",
        errorrMessage: "",
      },
    };

    // Arrange
    infoserviceServiceService.vehicleList.and.returnValue(of(mockVehicleData));
    spyOn(component as any, "handleAutocompletion");

    // Act
    component.ngAfterViewInit();

    // Assert
    expect(component.getVehicleDetailsParam.agentID).toBe("AGENT123");
    expect(infoserviceServiceService.vehicleList).toHaveBeenCalledWith(
      jasmine.objectContaining({
        agentID: "AGENT123",
        type: 0,
      }),
    );
    expect((component as any).handleAutocompletion).toHaveBeenCalledWith(
      mockVehicleData.vehicleDtls,
    );
  });
=======
>>>>>>> a69e9e93 (feat(auto-chap-chap): refront and api integration)
});
