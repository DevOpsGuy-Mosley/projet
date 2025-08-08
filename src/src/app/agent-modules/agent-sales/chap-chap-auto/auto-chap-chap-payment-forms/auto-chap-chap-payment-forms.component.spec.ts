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
import {
  AutoChapChapAssistance,
  ChapChapAutoType,
} from "../../models/chap-chap-auto.modules";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { InfoserviceServiceService } from "&app/agent-modules/services/infoservice-service.service";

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

const autoChapChapAssistance: AutoChapChapAssistance = {
  id: 0,
  indexAA: true,
  assistance: "AVANTAGE",
  montant: 0,
  selectionnable: 0,
  refs: "",
  mttc: 0,
};

describe("AutoChapChapPaymentFormsComponent", () => {
  let component: AutoChapChapPaymentFormsComponent;
  let fixture: ComponentFixture<AutoChapChapPaymentFormsComponent>;
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    const infoserviceServiceServiceSpy = jasmine.createSpyObj(
      "InfoserviceServiceService",
      ["vehicleList"],
    );
    await TestBed.configureTestingModule({
      imports: [
        AutoChapChapPaymentFormsComponent,
        ReactiveFormsModule,
        MatFormFieldModule,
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
    }).compileComponents();

    fixture = TestBed.createComponent(AutoChapChapPaymentFormsComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);

    // infoserviceServiceService = TestBed.inject(
    //   InfoserviceServiceService,
    // ) as jasmine.SpyObj<InfoserviceServiceService>;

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
        autoChapChapAssistance: [autoChapChapAssistance],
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
    });

    fixture.detectChanges();
  });

  // function setControlState(controlPath: string, value: any, touched = false) {
  //   const control = component.subscriptionChapChapForms.get(controlPath);
  //   control.setValue(value);
  //   if (touched) control.markAsTouched();
  // }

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
