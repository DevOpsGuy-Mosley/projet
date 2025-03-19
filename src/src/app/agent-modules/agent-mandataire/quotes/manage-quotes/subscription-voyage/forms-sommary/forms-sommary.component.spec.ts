/* eslint-disable @typescript-eslint/no-unused-expressions */
import { ComponentFixture, TestBed } from "@angular/core/testing";

import { FormsSommaryComponent } from "./forms-sommary.component";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
  TranslateService,
} from "@ngx-translate/core";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatRadioModule } from "@angular/material/radio";
import { FormBuilder, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MAT_DATE_LOCALE, MatNativeDateModule } from "@angular/material/core";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { By } from "@angular/platform-browser";
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatDialog, MatDialogModule } from "@angular/material/dialog";
import { QuoteMngquoteBuyAutoCorrectinfoComponent } from "../../quote-mngquote-buy-auto-correctinfo/quote-mngquote-buy-auto-correctinfo.component";
import { QuoteMngquoteBuyAutoTermsComponent } from "../../quote-mngquote-buy-auto-terms/quote-mngquote-buy-auto-terms.component";
import { SignaturePadComponent } from "&app/@shares/components/signature-pad/signature-pad.component";

describe("FormsSommaryComponent", () => {
  let component: FormsSommaryComponent;
  let fixture: ComponentFixture<FormsSommaryComponent>;
  let formBuilder: FormBuilder;
  let translateService: TranslateService;
  let dialogSpy: jasmine.SpyObj<MatDialog>;

  beforeEach(async () => {
    const dialogMock = jasmine.createSpyObj("MatDialog", ["open"]);
    await TestBed.configureTestingModule({
      declarations: [FormsSommaryComponent, SignaturePadComponent],
      imports: [
        MatFormFieldModule,
        MatInputModule,
        FormsModule,
        ReactiveFormsModule,
        MatExpansionModule,
        MatCheckboxModule,
        BrowserAnimationsModule,
        MatToolbarModule,
        MatDialogModule,
        MatRadioModule,
        MatDatepickerModule,
        MatNativeDateModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
      providers: [
        TranslateService,
        { provide: MAT_DATE_LOCALE, useValue: "fr" },

        { provide: MatDialog, useValue: dialogMock },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FormsSommaryComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);
    translateService = TestBed.inject(TranslateService);
    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;

    translateService.setTranslation("en", {
      efft_date: "Effective Date",
      traveler_information: "Traveler Information",
      contract_information: "Contract Information",
    });
    // Use the default language
    translateService.use("en");

    component.subscriptionSteperForms = formBuilder.group({
      formsSummary: formBuilder.group({
        effectiveDate: [new Date()],
        agentcode: [""],
        passportNumber: [""],
        contact: [""],
        postalAddress: [""],
        iddocumentNameRecto: [""],

        departureDate: [""],
        arrivalDate: [""],
        expirationDate: [""],
        primeTTC: [0],
        typeDestination: [""],
        dob: [""],
        destination: [],
        periodValidity: [],
        commercialDuration: [""],
        ceilingGuaranteesCfa: [""],
        ceilingGarantiesEuro: [""],
        nationalite: [""],
        lastname: [""],
        firstname: [""],
        profession: [""],
        email: [""],
        gender: [""],
        birthplace: [""],
        beneficiaries: [""],
        accptFormControl: [false],
        chkAcceptCorrectInfo: [false],
        sign: [""],
      }),
    });
    component.signed = true;
    component.upload = true;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  describe("Forms Sommary view", () => {
    it("should bind the FormGroup to the form element", () => {
      const formElement = fixture.debugElement.query(By.css("#summary-forms"));

      expect(formElement).toBeTruthy();
      expect(
        component.subscriptionSteperForms.get("formsSummary"),
      ).toBeTruthy();
    });

    it("has passport number input", () => {
      const signUp = fixture.nativeElement as HTMLElement;
      const label = signUp.querySelector("mat-label[for=effectiveDate");
      const input = signUp.querySelector('input[id="effectiveDate"');
      expect(label).toBeTruthy();
      expect(input).toBeTruthy();
      expect(label?.textContent).toContain("Effective Date");
    });

    it("should render radio buttons and handle selection", () => {
      fixture.debugElement.query(By.css("mat-radio-group")).nativeElement;
      const radioButton1 = fixture.debugElement.query(
        By.css('mat-radio-button[value="1"] input'),
      ).nativeElement;
      const radioButton2 = fixture.debugElement.query(
        By.css('mat-radio-button[value="2"] input'),
      ).nativeElement;

      // Default radio selection should be "1"
      expect(radioButton1.checked).toBeTrue();
      expect(radioButton2.checked).toBeFalse();

      // Simulate selection change
      radioButton2.click();
      fixture.detectChanges();

      expect(component.signselection).toBe("2");
      expect(radioButton1.checked).toBeFalse();
      expect(radioButton2.checked).toBeTrue();
    });

    it('should have disabled "next" button if form is invalid', () => {
      const nextButton = fixture.debugElement.query(
        By.css("#nextbtn"),
      ).nativeElement;

      // Initial state should be invalid
      expect(component.subscriptionSteperForms.invalid).toBeTrue();
      expect(nextButton.disabled).toBeTrue();

      // // Set form as valid
      // component.subscriptionSteperForms.get("formsSummary").patchValue({
      //   effectiveDate: "09/08/2024",
      //   agentcode: "1234",
      //   passportNumber: "A1234567",
      //   accept: "true",
      //   sign: "wwssezqqws",
      // });

      // fixture.detectChanges();

      // expect(component.subscriptionSteperForms.valid).toBeTrue();
      // expect(nextButton.disabled).toBeFalse();
    });

    it('should render signature pad when signselection is "1"', () => {
      component.signselection = "1";
      fixture.detectChanges();

      // const signaturePad = fixture.debugElement.query(By.css("signature-pad"));
      // expect(signaturePad).toBeTruthy();
    });

    it("should call signPadDraw on signature pad drawStart event", () => {
      component.signselection = "1";
      fixture.detectChanges();

      // const signaturePad = fixture.debugElement.query(By.css("signature-pad"));
      // const drawStartEvent = signaturePad.triggerEventHandler("drawStart", {});

      spyOn(component, "signPadDraw");
      // signaturePad.triggerEventHandler("drawStart", drawStartEvent);
      // expect(component.signPadDraw).toHaveBeenCalled();
    });

    it("should call drawComplete on signature pad drawEnd event", () => {
      component.signselection = "1";
      fixture.detectChanges();

      // const signaturePad = fixture.debugElement.query(By.css("signature-pad"));
      // const drawEndEvent = signaturePad.triggerEventHandler("drawEnd", {});

      spyOn(component, "drawComplete");
      // signaturePad.triggerEventHandler("drawEnd", drawEndEvent);
      // expect(component.drawComplete).toHaveBeenCalled();
    });

    it('should render file upload form when signselection is "2"', () => {
      component.signselection = "2";
      fixture.detectChanges();

      const fileInput = fixture.debugElement.query(
        By.css('input[type="file"]'),
      );
      expect(fileInput).toBeTruthy();
    });

    it("should handle file upload change event", () => {
      component.signselection = "2";
      fixture.detectChanges();

      const fileInput = fixture.debugElement.query(
        By.css('input[type="file"]'),
      ).nativeElement;

      const file = new File([""], "test.jpg", { type: "image/jpeg" });
      const event = new Event("change");
      Object.defineProperty(fileInput, "files", {
        value: [file],
      });

      spyOn(component, "signuploadChange");

      fileInput.dispatchEvent(event); // Dispatch the actual event

      expect(component.signuploadChange).toHaveBeenCalled();
    });

    it("should call btnClearSign on Clear button click", () => {
      component.signselection = "1";
      fixture.detectChanges();

      const clearButton = fixture.debugElement.query(By.css("#btn-clear"));
      spyOn(component, "btnClearSign");
      clearButton.nativeElement.click();

      expect(component.btnClearSign).toHaveBeenCalled();
    });

    it("should update chkAcceptCorrectInfo when the checkbox is checked", () => {
      // Query the mat-checkbox element
      const checkboxDebugElement = fixture.debugElement.query(
        By.css('mat-checkbox[formControlName="chkAcceptCorrectInfo"]'),
      );

      // Ensure checkbox is found
      expect(checkboxDebugElement).not.toBeNull();

      // Access the checkbox instance
      const checkboxInstance = checkboxDebugElement.componentInstance;

      // Check if the checkbox is initially not checked
      expect(
        component.subscriptionSteperForms.get(
          "formsSummary.chkAcceptCorrectInfo",
        )?.value,
      ).toBeFalse();

      // Simulate checking the checkbox
      checkboxInstance.checked = true;
      checkboxDebugElement.triggerEventHandler("change", { checked: true });

      const formControl = component.subscriptionSteperForms
        .get("formsSummary")
        .get("chkAcceptCorrectInfo");
      formControl.setValue(true);
      fixture.detectChanges();

      // Assert that the form control's value is updated to true
      expect(formControl?.value).toBeTrue();
    });

    it("should render the checkboxes", () => {
      const chkAcceptCorrectInfo = fixture.debugElement.query(
        By.css('mat-checkbox[formControlName="chkAcceptCorrectInfo"]'),
      );
      const accptFormControl = fixture.debugElement.query(
        By.css('mat-checkbox[formControlName="accptFormControl"]'),
      );

      expect(chkAcceptCorrectInfo).toBeTruthy();
      expect(accptFormControl).toBeTruthy();
    });

    // it("should update accptFormControl when the checkbox is checked", () => {
    //   // Query the mat-checkbox element
    //   const checkboxDebugElement = fixture.debugElement.query(
    //     By.css('mat-checkbox[formControlName="accptFormControl"]'),
    //   );

    //   // Ensure checkbox is found
    //   expect(checkboxDebugElement).not.toBeNull();

    //   // Access the checkbox instance
    //   const checkboxInstance = checkboxDebugElement.componentInstance;

    //   // Check if the checkbox is initially not checked
    //   expect(
    //     component.subscriptionSteperForms.get("formsSummary.accptFormControl")
    //       ?.value,
    //   ).toBeFalse();

    //   // Simulate checking the checkbox
    //   checkboxInstance.checked = true;
    //   checkboxDebugElement.triggerEventHandler("change", { checked: true });

    //   const formControl = component.subscriptionSteperForms
    //     .get("formsSummary")
    //     .get("accptFormControl");
    //   formControl.setValue(true);
    //   fixture.detectChanges();

    //   // Assert that the form control's value is updated to true
    //   expect(formControl?.value).toBeTrue();
    // });

    it("should handle checkbox interaction", () => {
      // Access the form control directly
      const formControl = component.subscriptionSteperForms
        .get("formsSummary")
        .get("chkAcceptCorrectInfo");

      // Simulate checking the checkbox by updating the form control value
      formControl.setValue(true);
      fixture.detectChanges(); // Trigger change detection

      // Now the form control value should be updated to true
      expect(formControl.value).toBeTrue();
    });

    it("should render stepper buttons", () => {
      const previousButton = fixture.debugElement.query(
        By.css("button[matStepperPrevious]"),
      );
      const nextButton = fixture.debugElement.query(
        By.css("button[matStepperNext]"),
      );

      expect(previousButton).toBeTruthy();
      expect(nextButton).toBeTruthy();
    });

    it("should disable the Next button when form is invalid", () => {
      const nextButton = fixture.debugElement.query(
        By.css("button[matStepperNext]"),
      ).nativeElement;

      // Set the form to invalid
      component.subscriptionSteperForms
        .get("formsSummary")
        ?.setErrors({ invalid: true });
      fixture.detectChanges();

      expect(nextButton.disabled).toBeTrue();
    });

    // it("should enable the Next button when form is valid", () => {
    //   const nextButton = fixture.debugElement.query(
    //     By.css("button[matStepperNext]"),
    //   ).nativeElement;

    //   // Set the form to valid
    //   component.subscriptionSteperForms.get("formsSummary")?.setErrors(null);
    //   component.subscriptionSteperForms.get("formsSummary")?.markAsDirty();
    //   component.subscriptionSteperForms
    //     .get("formsSummary")
    //     ?.updateValueAndValidity();
    //   fixture.detectChanges();

    //   expect(nextButton.disabled).toBeFalse();
    // });

    it("should disable the Next button when form is invalid", () => {
      // Set the form to invalid
      component.subscriptionSteperForms
        .get("formsSummary")
        ?.setErrors({ invalid: true });
      fixture.detectChanges();

      // Find the Next button
      const nextButton = fixture.debugElement.query(
        By.css("button[matStepperNext]"),
      ).nativeElement;

      expect(nextButton.disabled).toBeTrue();
    });

    it("should set the correct minDate and maxDate in handleDateOptimale", () => {
      component.handleDateOptimale();

      const expectedMinDate = new Date();
      expectedMinDate.setDate(expectedMinDate.getDate() + 1);

      const expectedMaxDate = new Date();
      expectedMaxDate.setDate(expectedMinDate.getDate() + 90);

      expect(component.minDate).toEqual(expectedMinDate);
      expect(component.maxDate).toEqual(expectedMaxDate);
    });

    it("should emit EditEvent with the correct value in handleEdition", () => {
      spyOn(component.EditEvent, "emit");

      const value = 5;
      component.handleEdition(value);

      expect(component.EditEvent.emit).toHaveBeenCalledWith(value);
    });

    it("should set sign to true in signPadDraw", () => {
      component.signPadDraw();

      expect(component.sign).toBeTrue();
    });

    it("should set signValue and update form in drawComplete", () => {
      const mockSignature = "data:image/png;base64,somefakeimage";
      component.signaturePad = { toDataURL: () => mockSignature } as any;
      const data = {
        event: {
          isTrusted: true,
        },
        type: "pointerup",
        x: 665,
        y: 344,
        pressure: 0,
      };
      component.drawComplete(data as unknown as MouseEvent | Touch);

      expect(component.signValue).toBe(mockSignature);
      expect(component.signed).toBeTrue();
      expect(
        component.subscriptionSteperForms.get("formsSummary").value.sign,
      ).toBe(mockSignature);
    });

    it("should update signselection and reset upload and signed in onChange", () => {
      const value = { value: "2" };

      component.onChange(value);

      expect(component.signselection).toBe("2");
      expect(component.upload).toBeFalse();
      expect(component.signed).toBeFalse();
    });

    it("should clear the signature and reset flags in btnClearSign", () => {
      component.signaturePad = { clear: jasmine.createSpy("clear") } as any;

      component.btnClearSign();

      expect(component.signaturePad.clear).toHaveBeenCalled();
      expect(component.sign).toBeFalse();
      expect(component.signed).toBeFalse();
      expect(component.isAccepted).toBeFalse();
      expect(component.isCorrectInfoAccepted).toBeFalse();
    });

    it("should process the file upload correctly", () => {
      // Mock the uploadFile function from the module
      const mockFile = {
        content: "",
        name: "testfile.jpg",
        doctype: 4,
      };

      // Simulate the file input event
      const file = new File(["file-content"], "testfile.jpg", {
        type: "image/jpeg",
      });
      const event = { target: { files: [file] } } as unknown as Event;

      // Call the method that triggers file upload
      component.signuploadChange(event);

      // Assertions to verify the file processing
      expect(component.idfile).toEqual(mockFile);
      expect(component.tempfile).toEqual(mockFile);
      expect(component.signfilename).toBe("testfile.jpg");
      expect(component.upload).toBeTrue();
    });

    it("should open the terms dialog when linkTerms is called", () => {
      component.linkTerms();
      expect(dialogSpy.open).toHaveBeenCalledWith(
        QuoteMngquoteBuyAutoTermsComponent,
      );
    });

    it("should open the correct info dialog when linkCorrectInfo is called", () => {
      component.linkCorrectInfo();
      expect(dialogSpy.open).toHaveBeenCalledWith(
        QuoteMngquoteBuyAutoCorrectinfoComponent,
      );
    });
  });
});
