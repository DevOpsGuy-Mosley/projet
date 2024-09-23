import { ComponentFixture, TestBed } from "@angular/core/testing";
import { SubscriptionFormsContentComponent } from "./subscription-forms-content.component";
import { InfoserviceServiceService } from "&app/agent-modules/services/infoservice-service.service";
import { HttpClient, HttpClientModule } from "@angular/common/http";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { CustomMaterialModule } from "&app/@shares";
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { UserService } from "&app/@core/services/user-service";
import { of } from "rxjs";
import { userInfosMock, vehicleDetailsMock } from "../../../@shares/mocks";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";
import { DatePipe } from "@angular/common";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatAutocompleteModule } from "@angular/material/autocomplete";
import { MatIconModule } from "@angular/material/icon";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { DateAdapter, MAT_DATE_FORMATS } from "@angular/material/core";
import { CustomDateAdapter } from "&app/@core/utils/mocks/custom-date-adapter";
import { MatSelect, MatSelectModule } from "@angular/material/select";
import { By } from "@angular/platform-browser";
// import { Files } from "&app/agent-modules/models/subscriptionDS";
// import * as mockFileUploadUtils from "&app/@shares/mocks/file-upload.utils.mock";

describe("SubscriptionFormsContentComponent", () => {
  let component: SubscriptionFormsContentComponent;
  let fixture: ComponentFixture<SubscriptionFormsContentComponent>;
  let infoservice: InfoserviceServiceService;
  let mockUserService: jasmine.SpyObj<UserService>;
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    mockUserService = jasmine.createSpyObj("UserService", ["getUserInfos"]);

    await TestBed.configureTestingModule({
      declarations: [SubscriptionFormsContentComponent],
      providers: [
        FormBuilder,
        InfoserviceServiceService,
        DatePipe,
        { provide: UserService, useValue: mockUserService },
        { provide: DateAdapter, useClass: CustomDateAdapter },
        { provide: MAT_DATE_FORMATS, useValue: {} },
      ],
      imports: [
        HttpClientModule,
        ReactiveFormsModule,
        BrowserAnimationsModule,
        MatFormFieldModule,
        MatInputModule,
        MatIconModule,
        MatSelectModule,
        MatDatepickerModule,
        MatAutocompleteModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SubscriptionFormsContentComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);
    infoservice = TestBed.inject(InfoserviceServiceService);

    component.chapChapForms = formBuilder.group({
      subscriptionForms: formBuilder.group({
        cubcapFormControl: ["C50", Validators.required],
        contractDuration: ["YEARLY", Validators.required],
        registrationNumber: ["", Validators.required],
        modelMotor: ["", Validators.required],
        makeMotor: ["", Validators.required],
        fullName: ["", Validators.required],
        ownerContact: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
        effDate: ["", Validators.required],
      }),
    });

    component.contractDurations = [
      { value: "MONTHLY", type: "Monthly", label: "1 month" },
      { value: "YEARLY", type: "Yearly", label: "1 year" },
    ];

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  describe(" FormGroup to the form element", () => {
    it("should bind the FormGroup to the form element", () => {
      const formElement = fixture.debugElement.query(
        By.css("#subscription-forms"),
      );

      expect(formElement).toBeTruthy();
      expect(component.chapChapForms.get("subscriptionForms")).toBeTruthy();
    });

    it("has cub cap selection", () => {
      const fieldElement = fixture.nativeElement as HTMLElement;
      const label = fieldElement.querySelector(
        "mat-label[for=cubcapFormControl",
      );
      const input = fieldElement.querySelector(
        'mat-select[formControlName="cubcapFormControl"]',
      );
      expect(label).toBeTruthy();
      expect(input).toBeTruthy();
      expect(label?.textContent).toContain("cub_cap");
    });

    it("has product name input", () => {
      const fieldElement = fixture.nativeElement as HTMLElement;
      const label = fieldElement.querySelector(
        "mat-label[for=contractDuration",
      );
      const input = fieldElement.querySelector(
        'mat-select[formControlName="contractDuration"]',
      );
      expect(label).toBeTruthy();
      expect(input).toBeTruthy();
      expect(label?.textContent).toContain("cont_length");
    });

    // it("should populate mat-select options", () => {
    //   component.contractDurations = [
    //     { value: "MONTHLY", type: "Monthly", label: "1 month" },
    //     { value: "YEARLY", type: "Yearly", label: "1 year" },
    //   ];

    //   fixture.detectChanges();

    //   const fieldElement = fixture.nativeElement as HTMLElement;
    //   const options = fieldElement.querySelectorAll(
    //     "mat-option[id='contractDuration']",
    //   );

    //   expect(options.length).toBe(2); // Ensure 2 options are rendered

    //   // Check the content of the options
    //   expect(options[0].textContent).toContain("Monthly"); // Test first option label
    //   expect(options[1].textContent).toContain("Yearly");
    // });

    it("should update the form control value when a new option is selected", async () => {
      // Get reference to the MatSelect instance
      const selectDebugElement = fixture.debugElement.query(
        By.css("#contractDuration"),
      );
      const matSelect = selectDebugElement.componentInstance as MatSelect;

      // Open the mat-select programmatically
      matSelect.open();
      fixture.detectChanges(); // Trigger change detection after opening

      // Wait for the options to be available after the mat-select opens
      fixture.whenStable().then(() => {
        const options = fixture.debugElement.nativeElement.querySelectorAll(
          "mat-option[id='contractDuration']",
        );

        // Ensure the options are available before trying to click
        expect(options.length).toBe(2);

        // Simulate clicking the first option (Monthly)
        options[0].click();
        fixture.detectChanges(); // Trigger change detection after the selection

        // Verify that the value has been updated in the form group
        expect(
          component.chapChapForms.get("subscriptionForms.contractDuration")
            ?.value,
        ).toBe("MONTHLY");
      });
    });
  });

  it("should fetch user details and vehicle list on init", () => {
    mockUserService.getUserInfos.and.returnValue(userInfosMock);

    spyOn(infoservice, "VehicleList").and.returnValue(of(vehicleDetailsMock));

    component.ngOnInit();

    expect(component.agentDtls).toEqual(userInfosMock);
    expect(component.getVechDetailsParam.agentID).toBe("12345");
    expect(infoservice.VehicleList).toHaveBeenCalledWith({
      agentID: "12345",
      type: 1,
    });
    expect(component.vehicleDtls).toEqual(vehicleDetailsMock.vehicleDtls);
  });

  it("should handle empty vehicle details correctly", () => {
    mockUserService.getUserInfos.and.returnValue(userInfosMock);
    vehicleDetailsMock.apistatus = false;
    vehicleDetailsMock.vehicleDtls = [{ make: "", model: [""] }];
    spyOn(infoservice, "VehicleList").and.returnValue(of(vehicleDetailsMock));

    component.ngOnInit();

    expect(component.agentDtls).toEqual(userInfosMock);
    expect(component.getVechDetailsParam.agentID).toBe("12345");
    expect(infoservice.VehicleList).toHaveBeenCalledWith({
      agentID: "12345",
      type: 1,
    });
    expect(component.vehicleDtls).toEqual([{ make: "", model: [""] }]);
  });

  it("should return the correct make from vehiculeDetailsTrackBy", () => {
    const mockItem = { make: "Toyota", model: ["Camry", "Corolla"] };

    // Call the trackBy function
    const result = component.vehiculeDetailsTrackBy(0, mockItem);

    // Expect the result to be the make of the item
    expect(result).toBe("Toyota");
  });

  it("should handle multiple items correctly", () => {
    const mockItems = [
      { make: "Toyota", model: ["Camry", "Corolla"] },
      { make: "Honda", model: ["Civic", "Accord"] },
    ];

    // Call the trackBy function for each item
    mockItems.forEach((item, index) => {
      const result = component.vehiculeDetailsTrackBy(index, item);
      expect(result).toBe(item.make);
    });
  });

  it("should return the correct value from handleTrackBy", () => {
    const mockItem = { label: "Label1", value: "Value1", type: "Type1" };

    // Call the trackBy function
    const result = component.handleTrackBy(0, mockItem);

    // Expect the result to be the value of the item
    expect(result).toBe("Value1");
  });

  it("should handle multiple items correctly", () => {
    const mockItems = [
      { label: "Label1", value: "Value1", type: "Type1" },
      { label: "Label2", value: "Value2", type: "Type2" },
    ];

    // Call the trackBy function for each item
    mockItems.forEach((item, index) => {
      const result = component.handleTrackBy(index, item);
      expect(result).toBe(item.value);
    });
  });

  it('should return "req_field" if ownerContact is required and touched', () => {
    const ownerContact = component.chapChapForms
      ?.get("subscriptionForms")
      .get("ownerContact");
    ownerContact?.markAsTouched();
    ownerContact?.setValue("");
    expect(component.phoneErrors).toBe("req_field");
  });

  // it('should return "phone_number_warning" if ownerContact has a pattern error and is dirty', () => {
  //   const ownerContact = component.subscriptionForms.get("ownerContact");
  //   ownerContact?.markAsDirty();
  //   ownerContact?.setValue("invalidPhoneNumber");
  //   expect(component.phoneErrors).toBe("phone_number_warning");
  // });

  it('should return "req_field" if ownerContact is required but not touched or dirty', () => {
    const ownerContact = component.chapChapForms
      .get("subscriptionForms")
      ?.get("ownerContact");
    ownerContact?.setValue("");
    ownerContact?.markAsTouched();
    ownerContact?.markAsDirty();

    expect(component.phoneErrors).toBe("req_field");
  });

  it("should return undefined if there are no errors", () => {
    const ownerContact = component.chapChapForms
      ?.get("subscriptionForms")
      .get("ownerContact");
    ownerContact?.setValue("1234567890");
    expect(component.phoneErrors).toBeUndefined();
  });

  it("has fullName input", () => {
    const fieldElement = fixture.nativeElement as HTMLElement;
    const label = fieldElement.querySelector("mat-label[for=fullName");
    const input = fieldElement.querySelector(
      'input[formControlName="fullName"]',
    );
    expect(label).toBeTruthy();
    expect(input).toBeTruthy();
    expect(label?.textContent).toContain("owners_fullname");
  });

  it("has ownerContact input", () => {
    const fieldElement = fixture.nativeElement as HTMLElement;
    const label = fieldElement.querySelector("mat-label[for=ownerContact");
    const input = fieldElement.querySelector(
      'input[formControlName="ownerContact"]',
    );
    expect(label).toBeTruthy();
    expect(input).toBeTruthy();
    expect(label?.textContent).toContain("owner_contact");
  });

  it("has efft_date input", () => {
    const fieldElement = fixture.nativeElement as HTMLElement;
    const label = fieldElement.querySelector("mat-label[for=effDate");
    const input = fieldElement.querySelector(
      'input[formControlName="effDate"]',
    );
    expect(label).toBeTruthy();
    expect(input).toBeTruthy();
    expect(label?.textContent).toContain("efft_date");
  });
});
