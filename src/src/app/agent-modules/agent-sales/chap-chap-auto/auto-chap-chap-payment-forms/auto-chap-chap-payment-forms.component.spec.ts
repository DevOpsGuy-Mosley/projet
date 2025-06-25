import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AutoChapChapPaymentFormsComponent } from "./auto-chap-chap-payment-forms.component";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";
import { By } from "@angular/platform-browser";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import {
  NewEnergy,
  PERIODICITY,
  Profession,
} from "&app/agent-modules/models/commonDS";
import { ChapChapAutoType } from "../../models/chap-chap-auto.modules";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { InfoserviceServiceService } from "&app/agent-modules/services/infoservice-service.service";
<<<<<<< HEAD

import { of } from "rxjs";
import { HttpClientModule } from "@angular/common/http";
import { MatAutocompleteModule } from "@angular/material/autocomplete";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { NO_ERRORS_SCHEMA } from "@angular/core";
import { MatNativeDateModule } from "@angular/material/core";
import { MatButtonModule } from "@angular/material/button";
import { MatStepperModule } from "@angular/material/stepper";
import { MatDialog } from "@angular/material/dialog";
import { CdkStepper } from "@angular/cdk/stepper";
import { nonZeroAmountValidator } from "&app/@core/utils/forms-validations";
=======
import {
  GetVechDetailsParam,
  VechDetails,
} from "&app/agent-modules/models/InfoServiceDS";
import { of } from "rxjs";
import { HttpClientModule } from "@angular/common/http";
>>>>>>> 5290cc84 (feat(chap-chap-auto): payment forms implemetation)

describe("AutoChapChapPaymentFormsComponent", () => {
  let component: AutoChapChapPaymentFormsComponent;
  let fixture: ComponentFixture<AutoChapChapPaymentFormsComponent>;
  let formBuilder: FormBuilder;
  let infoserviceServiceService: jasmine.SpyObj<InfoserviceServiceService>;

  beforeEach(async () => {
    const infoserviceServiceServiceSpy = jasmine.createSpyObj(
      "InfoserviceServiceService",
<<<<<<< HEAD
      ["vehicleList"],
=======
      ["VehicleList"],
>>>>>>> 5290cc84 (feat(chap-chap-auto): payment forms implemetation)
    );
    await TestBed.configureTestingModule({
      imports: [
        AutoChapChapPaymentFormsComponent,
        ReactiveFormsModule,
        MatFormFieldModule,
<<<<<<< HEAD
=======
        BrowserAnimationsModule,
        HttpClientModule,
>>>>>>> 5290cc84 (feat(chap-chap-auto): payment forms implemetation)
        MatInputModule,
        HttpClientModule,
        MatAutocompleteModule,
        MatDatepickerModule,
        MatNativeDateModule,
        BrowserAnimationsModule,
        MatStepperModule,
        MatButtonModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
      providers: [
        FormBuilder,
        {
          provide: InfoserviceServiceService,
          useValue: infoserviceServiceServiceSpy,
        },
<<<<<<< HEAD
        {
          provide: MatDialog,
          useValue: {
            open: () => ({ afterClosed: () => of(true) }),
            closeAll: () => {},
          },
        },
        {
          provide: CdkStepper,
          useValue: {
            next: () => {},
            previous: () => {},
          },
        },
      ],
      schemas: [NO_ERRORS_SCHEMA],
=======
      ],
>>>>>>> 5290cc84 (feat(chap-chap-auto): payment forms implemetation)
    }).compileComponents();

    fixture = TestBed.createComponent(AutoChapChapPaymentFormsComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);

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
        ownerContact: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
        contractDuration: [PERIODICITY.DEFAULT, Validators.required],
        effectiveDate: [new Date(), Validators.required],
      }),
      paymentForms: formBuilder.group({
        autoChapChapAssistance: [null],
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
        conditionsTermsAccepted: [false, Validators.required],
        exactInformationAccepted: [false, Validators.required],
      }),
      paymentForms: formBuilder.group({
        registrationNo: ["", Validators.required],
        marke: ["", Validators.required],
        model: ["", Validators.required],
        fullname: ["", Validators.required],
        ownerContact: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
        effectiveDate: [new Date(), Validators.required],
      }),
    });

    fixture.detectChanges();
  });

  function setControlState(controlPath: string, value: any, touched = false) {
    const control = component.subscriptionChapChapForms.get(controlPath);
    control.setValue(value);
    if (touched) control.markAsTouched();
  }

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should render the auto chap chap title", () => {
    const fieldElement = fixture.nativeElement as HTMLElement;
    const titleEl = fixture.debugElement.query(By.css("#title"));
    const titleContent = fieldElement.querySelector("h5[id=title");
    expect(titleEl).toBeTruthy();
    expect(titleEl.nativeElement.classList).toContain("title");
    expect(titleContent.textContent).toContain("information_be_provided");
  });

<<<<<<< HEAD
  describe("effective date control", () => {
    it("should render the datepicker input and update form control on value change", () => {
      const input = fixture.debugElement.query(
        By.css('input[formControlName="effectiveDate"]'),
      ).nativeElement;
      input.value = new Date("2023-12-31");
      input.dispatchEvent(new Event("input"));
      fixture.detectChanges();
      const control = component.subscriptionChapChapForms?.get("paymentForms");

      expect(control.get("effectiveDate").value).toEqual(
        new Date("2023-12-31"),
      );
    });

    describe("payment telephone number errors", () => {
      it('should return "req_field" if paymentTelephoneNumber is required and touched', () => {
        const phoneControl = component.subscriptionChapChapForms.get(
          "paymentForms.paymentTelephoneNumber",
        );
        phoneControl.markAsTouched();
        phoneControl.setValue("");
        expect(component.paymentTelephoneNumberErrors).toBe("req_field");
      });

      it('should return "allow_only_number_warning" if paymentTelephoneNumber has pattern error', () => {
        const phoneControl = component.subscriptionChapChapForms.get(
          "paymentForms.paymentTelephoneNumber",
        );
        phoneControl.markAsTouched();
        phoneControl.setValue("abc123");
        expect(component.paymentTelephoneNumberErrors).toBe(
          "allow_only_number_warning",
        );
      });

      it('should return "phone_number_warning" if paymentTelephoneNumber is too short', () => {
        const phoneControl = component.subscriptionChapChapForms.get(
          "paymentForms.paymentTelephoneNumber",
        );
        phoneControl.setValue("123");
        phoneControl.markAsTouched();
        phoneControl.updateValueAndValidity(); // less than minlength
        expect(component.paymentTelephoneNumberErrors).toBe(
          "phone_number_warning",
        );
      });

      it("should return undefined if paymentTelephoneNumber is valid", () => {
        const phoneControl = component.subscriptionChapChapForms.get(
          "paymentForms.paymentTelephoneNumber",
        );
        phoneControl.markAsTouched();
        phoneControl.setValue("0587451205"); // Make sure this meets all validators
        expect(component.paymentTelephoneNumberErrors).toBeUndefined();
      });

      it("should return undefined if paymentTelephoneNumber is invalid but not touched or dirty", () => {
        const phoneControl = component.subscriptionChapChapForms.get(
          "paymentForms.paymentTelephoneNumber",
        );
        phoneControl.setValue("");
        expect(component.paymentTelephoneNumberErrors).toBeUndefined();
      });
    });

    describe("payment method", () => {
      it("should set payment method to ORANGE", () => {
        const response = {
          isOrange: true,
          isMtn: false,
          isWave: false,
          isMoov: false,
          isValidPhoneNumber: true,
        };
        component.paymentmethodeSelected(response);
        const paymentMethod = component.subscriptionChapChapForms.get(
          "paymentForms.paymentMethod",
        ).value;
        expect(paymentMethod).toBe("ORANGE");
        expect(component.isOrangeSelected).toBeTrue();
        expect(component.isMtnSelected).toBeFalse();
        expect(component.isWaveSelected).toBeFalse();
        expect(component.isMoovSelected).toBeFalse();
        expect(component.isValideNumber).toBeTrue();
      });

      it("should set payment method to MTN", () => {
        const response = {
          isOrange: false,
          isMtn: true,
          isWave: false,
          isMoov: false,
          isValidPhoneNumber: false,
        };
        component.paymentmethodeSelected(response);
        const paymentMethod = component.subscriptionChapChapForms.get(
          "paymentForms.paymentMethod",
        ).value;
        expect(paymentMethod).toBe("MTN");
        expect(component.isMtnSelected).toBeTrue();
        expect(component.isOrangeSelected).toBeFalse();
        expect(component.isWaveSelected).toBeFalse();
        expect(component.isMoovSelected).toBeFalse();
        expect(component.isValideNumber).toBeFalse();
      });

      it("should set payment method to WAVE", () => {
        const response = {
          isOrange: false,
          isMtn: false,
          isWave: true,
          isMoov: false,
          isValidPhoneNumber: false,
        };
        component.paymentmethodeSelected(response);
        const paymentMethod = component.subscriptionChapChapForms.get(
          "paymentForms.paymentMethod",
        ).value;
        expect(paymentMethod).toBe("WAVE");
        expect(component.isMtnSelected).toBeFalse();
        expect(component.isOrangeSelected).toBeFalse();
        expect(component.isWaveSelected).toBeTrue();
        expect(component.isMoovSelected).toBeFalse();
        expect(component.isValideNumber).toBeFalse();
      });
      it("should set payment method to MOOV", () => {
        const response = {
          isOrange: false,
          isMtn: false,
          isWave: false,
          isMoov: true,
          isValidPhoneNumber: false,
        };
        component.paymentmethodeSelected(response);
        const paymentMethod = component.subscriptionChapChapForms.get(
          "paymentForms.paymentMethod",
        ).value;
        expect(paymentMethod).toBe("MOOV");
        expect(component.isMtnSelected).toBeFalse();
        expect(component.isOrangeSelected).toBeFalse();
        expect(component.isWaveSelected).toBeFalse();
        expect(component.isMoovSelected).toBeTrue();
        expect(component.isValideNumber).toBeFalse();
      });
    });
    it("should disable the Pay button if paymentForms is invalid", () => {
      component.subscriptionChapChapForms
        .get("paymentForms")
        .setErrors({ invalid: true });
      fixture.detectChanges();
      const payBtn = fixture.debugElement.query(
        By.css(".new-btn-pay"),
      ).nativeElement;
      expect(payBtn.disabled).toBeTrue();
    });
  });
=======
  describe("registrationNoErrors", () => {
    it('should return "req_field" if registrationNo is invalid and touched', () => {
      setControlState("paymentForms.registrationNo", "", true);
      expect(component.registrationNoErrors).toBe("req_field");
    });

    it("should return null if registrationNo is valid", () => {
      setControlState("paymentForms.registrationNo", "ABC123", true);
      expect(component.registrationNoErrors).toBeNull();
    });

    it("should return null if registrationNo is invalid but not touched or dirty", () => {
      setControlState("paymentForms.registrationNo", "");
      expect(component.registrationNoErrors).toBeNull();
    });
  });

  describe("modelErrors", () => {
    it('should return "req_field" if model is invalid and touched', () => {
      setControlState("paymentForms.model", "", true);
      expect(component.modelErrors).toBe("req_field");
    });

    it("should return undefined if model is valid", () => {
      setControlState("paymentForms.model", "Corolla", true);
      expect(component.modelErrors).toBeUndefined();
    });

    it("should return undefined if model is invalid but not touched or dirty", () => {
      setControlState("paymentForms.model", "");
      expect(component.modelErrors).toBeUndefined();
    });
  });

  // describe("fullname errors", () => {
  //   it('should return "req_field" if fullname is invalid and touched', () => {
  //     setControlState("paymentForms.fullname", "", true);
  //     expect(component.modelErrors).toBe("req_field");
  //   });

  //   it("should return undefined if fullname is valid", () => {
  //     setControlState("paymentForms.fullname", "Yao Jean", true);
  //     expect(component.modelErrors).toBeUndefined();
  //   });

  //   it("should return undefined if fullname is invalid but not touched or dirty", () => {
  //     setControlState("paymentForms.fullname", "");
  //     expect(component.modelErrors).toBeUndefined();
  //   });
  // });
  // describe("fullname errors", () => {
  //   it('should return "req_field" if fullname is invalid and touched', () => {
  //     setControlState("paymentForms.fullname", "", true);
  //     expect(component.modelErrors).toBe("req_field");
  //   });

  //   it("should return undefined if fullname is valid", () => {
  //     setControlState("paymentForms.fullname", "Yao Jean", true);
  //     expect(component.modelErrors).toBeUndefined();
  //   });

  //   it("should return undefined if fullname is invalid but not touched or dirty", () => {
  //     setControlState("paymentForms.fullname", "");
  //     expect(component.modelErrors).toBeUndefined();
  //   });
  // });
  describe("ownerContact errors", () => {
    it('should return "req_field" if ownerContact is required and touched', () => {
      const phoneControl = component.subscriptionChapChapForms.get(
        "paymentForms.ownerContact",
      );
      phoneControl.markAsTouched();
      phoneControl.setValue("");
      expect(component.phoneErrors).toBe("req_field");
    });

    it('should return "allow_only_number_warning" if ownerContact has pattern error', () => {
      const phoneControl = component.subscriptionChapChapForms.get(
        "paymentForms.ownerContact",
      );
      phoneControl.markAsTouched();
      phoneControl.setValue("abc123");
      expect(component.phoneErrors).toBe("allow_only_number_warning");
    });

    it('should return "phone_number_warning" if ownerContact is too short', () => {
      const phoneControl = component.subscriptionChapChapForms.get(
        "paymentForms.ownerContact",
      );
      phoneControl.markAsTouched();
      phoneControl.setValue("123"); // less than minlength
      expect(component.phoneErrors).toBe("phone_number_warning");
    });

    it("should return undefined if ownerContact is valid", () => {
      const phoneControl = component.subscriptionChapChapForms.get(
        "paymentForms.ownerContact",
      );
      phoneControl.markAsTouched();
      phoneControl.setValue("0587451205"); // Make sure this meets all validators
      expect(component.phoneErrors).toBeUndefined();
    });

    it("should return undefined if ownerContact is invalid but not touched or dirty", () => {
      const phoneControl = component.subscriptionChapChapForms.get(
        "paymentForms.ownerContact",
      );
      phoneControl.setValue("");
      expect(component.phoneErrors).toBeUndefined();
    });
  });

  it("should return the make property as the trackBy value", () => {
    const item = { make: "Toyota", model: ["Corolla", "Camry"] };
    const result = component.vehiculeDetailsTrackBy(0, item);
    expect(result).toBe("Toyota");
  });

  it("should work with different makes", () => {
    const item = { make: "Honda", model: ["Civic", "Accord"] };
    const result = component.vehiculeDetailsTrackBy(1, item);
    expect(result).toBe("Honda");
  });

  it('should return "req_field" if marke is invalid and touched', () => {
    const markeControl =
      component.subscriptionChapChapForms.get("paymentForms.marke");
    markeControl.markAsTouched();
    markeControl.setValue("");
    expect(component.makeErrors).toBe("req_field");
  });

  it("should return undefined if marke is valid", () => {
    const markeControl =
      component.subscriptionChapChapForms.get("paymentForms.marke");
    markeControl.setValue("Toyota");
    markeControl.markAsTouched();
    expect(component.makeErrors).toBeUndefined();
  });

  it("should return undefined if marke is invalid but not touched or dirty", () => {
    const markeControl =
      component.subscriptionChapChapForms.get("paymentForms.marke");
    markeControl.setValue("");
    expect(component.makeErrors).toBeUndefined();
  });
  it('should return "req_field" if marke is invalid and touched', () => {
    const markeControl =
      component.subscriptionChapChapForms.get("paymentForms.marke");
    markeControl.markAsTouched();
    markeControl.setValue("");
    expect(component.makeErrors).toBe("req_field");
  });

  it("should return undefined if marke is valid", () => {
    const markeControl =
      component.subscriptionChapChapForms.get("paymentForms.marke");
    markeControl.setValue("Toyota");
    markeControl.markAsTouched();
    expect(component.makeErrors).toBeUndefined();
  });

  it("should return undefined if marke is invalid but not touched or dirty", () => {
    const markeControl =
      component.subscriptionChapChapForms.get("paymentForms.marke");
    markeControl.setValue("");
    expect(component.makeErrors).toBeUndefined();
  });

  it("should handle file upload and process content", async () => {
    spyOn(component, "handleAutocompletion");
    const mockMake: VechDetails = {
      vehicleDtls: [
        {
          make: "CITROEN",
          model: [] as string[],
        },
        {
          make: "OPEL",
          model: [],
        },
      ],
      apiErrorDtls: null as any,
      apistatus: true,
    };

    const getVehicleDetailsParam: GetVechDetailsParam = {
      agentID: "",
      type: 0,
    };

    infoserviceServiceService.VehicleList.and.returnValue(of(mockMake));

    component.vehicleMakeList();

    expect(infoserviceServiceService.VehicleList).toHaveBeenCalledWith(
      getVehicleDetailsParam,
    );
    expect(component.handleAutocompletion).toHaveBeenCalledWith(
      mockMake.vehicleDtls,
    );
    expect(component.vehicleDetails).toEqual(mockMake.vehicleDtls);
  });

  it("should set agentDtls, assign agentID, and call vehicleMakeList", () => {
    spyOn(component, "vehicleMakeList");
    component.ngAfterViewInit();

    expect(component.vehicleMakeList).toHaveBeenCalled();
  });
>>>>>>> 5290cc84 (feat(chap-chap-auto): payment forms implemetation)
});
