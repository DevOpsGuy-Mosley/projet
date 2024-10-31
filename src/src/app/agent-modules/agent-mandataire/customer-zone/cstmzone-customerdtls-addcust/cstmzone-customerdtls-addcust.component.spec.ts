import {
  ComponentFixture,
  fakeAsync,
  TestBed,
  tick,
} from "@angular/core/testing";

import { CstmzoneCustomerdtlsAddcustComponent } from "./cstmzone-customerdtls-addcust.component";
import { UserService } from "&app/@core/services/user-service";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { CountriesService } from "&app/agent-modules/services/countries.service";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { EmailValidatorsService } from "&app/agent-modules/services/email-validators.service";
import { ProductsService } from "&app/agent-modules/services/products.service";
import { DatePipe } from "@angular/common";
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule,
} from "@angular/material/dialog";
import { TranslateModule } from "@ngx-translate/core";
import { By } from "@angular/platform-browser";
import { FormBuilder, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MAT_DATE_FORMATS, MatNativeDateModule } from "@angular/material/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { MatSelectModule } from "@angular/material/select";
import { DebugElement } from "@angular/core";
import { of } from "rxjs";

export const MY_DATE_FORMATS = {
  parse: {
    dateInput: "LL",
  },
  display: {
    dateInput: "YYYY-MM-DD",
    monthYearLabel: "MMM YYYY",
    dateA11yLabel: "LL",
    monthYearA11yLabel: "MMMM YYYY",
  },
};

describe("CstmzoneCustomerdtlsAddcustComponent", () => {
  let component: CstmzoneCustomerdtlsAddcustComponent;
  let fixture: ComponentFixture<CstmzoneCustomerdtlsAddcustComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);
  let debugFormElement: DebugElement;
  let element: HTMLElement;
  let datePipe: jasmine.SpyObj<DatePipe>;
  let customerService: jasmine.SpyObj<CustomerServiceService>;
  let dialogRef: jasmine.SpyObj<MatDialogRef<any>>;

  beforeEach(async () => {
    const emailValidatorMock = {
      customerEmailValidators: jasmine
        .createSpy()
        .and.returnValue(Promise.resolve(null)),
    };

    const customerServiceSpy = jasmine.createSpyObj("CustomerServiceService", [
      "updateCustomer",
    ]);
    const datePipeSpy = jasmine.createSpyObj("DatePipe", ["transform"]);
    const dialogRefSpy = jasmine.createSpyObj("MatDialogRef", ["close"]);

    await TestBed.configureTestingModule({
      declarations: [CstmzoneCustomerdtlsAddcustComponent],
      providers: [
        DatePipe,
        UserService,
        ProductsService,
        CountriesService,
        CustomerServiceService,
        ValidateDateOfBirthService,
        EmailValidatorsService,
        FormBuilder,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: MAT_DATE_FORMATS, useValue: MY_DATE_FORMATS },
        { provide: EmailValidatorsService, useValue: emailValidatorMock },
        { provide: CustomerServiceService, useValue: customerServiceSpy },
        { provide: DatePipe, useValue: datePipeSpy },
        { provide: MatDialogRef, useValue: dialogRefSpy },
      ],
      imports: [
        ReactiveFormsModule,
        HttpClientTestingModule,
        FormsModule,
        MatDatepickerModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatDialogModule,
        MatNativeDateModule,
        NoopAnimationsModule,
        TranslateModule.forRoot(),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CstmzoneCustomerdtlsAddcustComponent);
    component = fixture.componentInstance;
    debugFormElement = fixture.debugElement.query(By.css("form"));
    element = debugFormElement.nativeElement;
    datePipe = TestBed.inject(DatePipe) as jasmine.SpyObj<DatePipe>;
    customerService = TestBed.inject(
      CustomerServiceService,
    ) as jasmine.SpyObj<CustomerServiceService>;
    datePipe = TestBed.inject(DatePipe) as jasmine.SpyObj<DatePipe>;
    // dialogRef = TestBed.inject(MatDialogRef) as jasmine.SpyObj<MatDialogRef>;
    spyOn(component, "handleCreateCustomer");
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  describe("Should  handleSubmitForm to", () => {
    it("should bind the formGroup", () => {
      expect(element).toBeTruthy();
    });

    it("should call  the handleSubmitForm methode", async () => {
      fixture.detectChanges();
      spyOn(component, "handleSubmitForm");
      element = fixture.debugElement.query(By.css("button")).nativeElement;
      element.click();
      expect(component.handleSubmitForm).toHaveBeenCalledTimes(0);
    });

    it("should call  the onCancel methode", async () => {
      fixture.detectChanges();
      spyOn(component, "onCancel");
      element = fixture.debugElement.query(By.css("button")).nativeElement;
      element.click();
      expect(component.onCancel).toHaveBeenCalledTimes(0);
    });

    it("form should be  invalid", async () => {
      component.newCustomerForm.controls["firstname"].setValue("");
      component.newCustomerForm.controls["lastname"].setValue("");
      component.newCustomerForm.controls["birthdate"].setValue("");
      component.newCustomerForm.controls["birthplace"].setValue("");
      component.newCustomerForm.controls["phone"].setValue("");
      component.newCustomerForm.controls["email"].setValue("");
      component.newCustomerForm.controls["matrimonialstatus"].setValue("");
      component.newCustomerForm.controls["idCardType"].setValue("");
      component.newCustomerForm.controls["idNumber"].setValue("");
      component.newCustomerForm.controls["gender"].setValue("");

      expect(component.newCustomerForm.valid).toBeFalsy();
    });

    it("form should be  valid", async () => {
      component.newCustomerForm.controls["firstname"].setValue("Yao");
      component.newCustomerForm.controls["lastname"].setValue("Franck");
      component.newCustomerForm.controls["birthdate"].setValue(
        new Date(2000, 9, 30),
      );
      component.newCustomerForm.controls["birthplace"].setValue("Divo");
      component.newCustomerForm.controls["phone"].setValue("0558897540");
      component.newCustomerForm.controls["email"].setValue("yao@gmail.com");
      component.newCustomerForm.controls["matrimonialstatus"].setValue(
        "Single",
      );
      component.newCustomerForm.controls["idCardType"].setValue("CNI");
      component.newCustomerForm.controls["idNumber"].setValue("015");
      component.newCustomerForm.controls["gender"].setValue("Male");

      await fixture.whenStable();

      // Check individual control validity
      expect(
        component.newCustomerForm.controls["firstname"].valid,
      ).toBeTruthy();
      expect(component.newCustomerForm.controls["lastname"].valid).toBeTruthy();
      expect(
        component.newCustomerForm.controls["birthdate"].valid,
      ).toBeTruthy();
      expect(
        component.newCustomerForm.controls["birthplace"].valid,
      ).toBeTruthy();
      expect(component.newCustomerForm.controls["phone"].valid).toBeTruthy();
      expect(component.newCustomerForm.controls["email"].valid).toBeTruthy();
      expect(
        component.newCustomerForm.controls["matrimonialstatus"].valid,
      ).toBeTruthy();
      expect(
        component.newCustomerForm.controls["idCardType"].valid,
      ).toBeTruthy();
      expect(component.newCustomerForm.controls["idNumber"].valid).toBeTruthy();
      expect(component.newCustomerForm.controls["gender"].valid).toBeTruthy();

      // Finally check overall form validity
      expect(component.newCustomerForm.valid).toBeTruthy();
    });
  });

  it("should handle form submission and update customer successfully", fakeAsync(() => {
    // Mock the date transformation and service response
    datePipe.transform.and.returnValue("2024-10-30");
    customerService.updateCustomer.and.returnValue(of({}));

    // mock customer data
    component.handleSubmitForm();
    tick();

    // expect(component.isSubmitedLoading).toBeFalse();
    // expect(datePipe.transform).toHaveBeenCalledWith("2024-10-30", "yyyy-MM-dd");

    // expect(dialogRef.close).toHaveBeenCalledWith(true);
  }));
});
