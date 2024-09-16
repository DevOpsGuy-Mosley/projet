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
import { AngularSignaturePadModule } from "@almothafar/angular-signature-pad";
import { FormBuilder, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MAT_DATE_LOCALE, MatNativeDateModule } from "@angular/material/core";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { By } from "@angular/platform-browser";
import { MatToolbarModule } from "@angular/material/toolbar";

describe("FormsSommaryComponent", () => {
  let component: FormsSommaryComponent;
  let fixture: ComponentFixture<FormsSommaryComponent>;
  let formBuilder: FormBuilder;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FormsSommaryComponent],
      imports: [
        MatFormFieldModule,
        MatInputModule,
        FormsModule,
        ReactiveFormsModule,
        MatExpansionModule,
        MatCheckboxModule,
        BrowserAnimationsModule,
        MatToolbarModule,
        MatRadioModule,
        AngularSignaturePadModule,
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
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FormsSommaryComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);
    translateService = TestBed.inject(TranslateService);

    translateService.setTranslation("en", {
      efft_date: "Effective Date",
      traveler_information: "Traveler Information",
      contract_information: "Contract Information",
    });
    // Use the default language
    translateService.use("en");

    component.subscriptionSteperForms = formBuilder.group({
      formsSummary: formBuilder.group({
        effectiveDate: [""],
        agentcode: [""],
        passportNumber: [""],
        contact: [""],
        postalAddress: [""],
        iddocumentNameRecto: [""],
        startDate: [""],
        returnDate: [""],
        expirationDate: [""],
        contLength: [""],
        full_name: [""],
        dob: [],
        destination: [],
        telephoneNo: [],
        passportNo: [""],
        premiumPayable: [""],
        beneficiaries: [""],
        accept: [""],
        sign: [""],
      }),
    });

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
      const radioGroup = fixture.debugElement.query(
        By.css("mat-radio-group"),
      ).nativeElement;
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

    // it("should handle checkbox interaction", () => {
    //   const checkbox = fixture.debugElement.query(
    //     By.css('mat-checkbox[formControlName="chkAcceptCorrectInfo"] input'),
    //   ).nativeElement;

    //   // Simulate checking the checkbox
    //   checkbox.click();
    //   fixture.detectChanges();

    //   expect(
    //     component.subscriptionSteperForms
    //       .get("formsSummary")
    //       .get("chkAcceptCorrectInfo").value,
    //   ).toBeTrue();
    // });
  });
});
