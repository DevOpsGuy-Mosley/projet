import { ComponentFixture, TestBed } from "@angular/core/testing";

import { TravelInfosFormsComponent } from "./travel-infos-forms.component";
import { MatButtonModule } from "@angular/material/button";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
} from "@ngx-translate/core";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { FormBuilder, ReactiveFormsModule } from "@angular/forms";
import { MatToolbarModule } from "@angular/material/toolbar";
import { By } from "@angular/platform-browser";

describe("TravelInfosFormsComponent", () => {
  let component: TravelInfosFormsComponent;
  let fixture: ComponentFixture<TravelInfosFormsComponent>;
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TravelInfosFormsComponent],
      imports: [
        BrowserAnimationsModule,
        MatButtonModule,
        MatFormFieldModule,
        ReactiveFormsModule,
        MatToolbarModule,
        MatInputModule,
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
    fixture = TestBed.createComponent(TravelInfosFormsComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);

    component.subscriptionSteperForms = formBuilder.group({
      travelerInformationForms: formBuilder.group({
        passportNumber: ["valid-passport-number"], // Provide valid default values
        contact: ["valid-contact"],
        postalAddress: ["valid-address"],
        iddocumentNameRecto: ["valid-document"],
        nationalite: ["valid-nationality"],
        email: ["valid-email@example.com"],
        lastname: ["valid-lastname"],
        firstname: ["valid-firstname"],
        profession: ["valid-profession"],
        gender: ["valid-gender"],
        dob: ["2000-01-01"],
        birthplace: ["valid-birthplace"],
      }),
    });
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  describe("Traveler information forms", () => {
    it("should bind the FormGroup to the form element", () => {
      const formElement = fixture.debugElement.query(
        By.css("#traveler-information-forms"),
      );

      expect(formElement).toBeTruthy();
      expect(
        component.subscriptionSteperForms.get("travelerInformationForms"),
      ).toBeTruthy();
    });

    it("has passport number input", () => {
      const signUp = fixture.nativeElement as HTMLElement;
      const label = signUp.querySelector("mat-label[for=passportNumber");
      const input = signUp.querySelector('input[id="passportNumber"');
      expect(label).toBeTruthy();
      expect(input).toBeTruthy();
      expect(label?.textContent).toContain("passport_number");
    });

    it("has traveler contact input", () => {
      const signUp = fixture.nativeElement as HTMLElement;
      const label = signUp.querySelector("mat-label[for=contact");
      const input = signUp.querySelector('input[id="contact"');
      expect(label).toBeTruthy();
      expect(input).toBeTruthy();
      expect(label?.textContent).toContain("traveler_ontact");
    });

    it("has postal address input", () => {
      const signUp = fixture.nativeElement as HTMLElement;
      const label = signUp.querySelector("mat-label[for=postalAddress");
      const input = signUp.querySelector('input[id="postalAddress"');
      expect(label).toBeTruthy();
      expect(input).toBeTruthy();
      expect(label?.textContent).toContain("postal_address");
    });

    it("has passport recto input", () => {
      const signUp = fixture.nativeElement as HTMLElement;
      const label = signUp.querySelector("mat-label[for=fileControlInput");
      const input = signUp.querySelector('input[id="fileControlInput"');
      const imgElement = fixture.debugElement.query(
        By.css("#upload"),
      ).nativeElement;
      expect(imgElement.src).toBe(
        "http://localhost:9877/assets/images/upload.svg",
      );
      expect(label).toBeTruthy();
      expect(input).toBeTruthy();
      expect(label?.textContent).toContain("download_passport");
    });

    describe("buttons test", () => {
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

      it('should disable the "Next" button when the form is invalid', () => {
        const button = fixture.debugElement.query(
          By.css("#btn-save"),
        ).nativeElement;

        // Ensure the form is invalid
        const travelerForm = component.subscriptionSteperForms.get(
          "travelerInformationForms",
        );
        travelerForm?.setErrors({ invalid: true });
        fixture.detectChanges();

        expect(button.disabled).toBeTrue();
      });

      it('should enable the "Next" button when the form is valid', () => {
        const button = fixture.debugElement.query(
          By.css("#btn-save"),
        ).nativeElement;

        // Ensure the form is valid
        const travelerForm = component.subscriptionSteperForms.get(
          "travelerInformationForms",
        );
        travelerForm?.setErrors(null); // Clear errors
        travelerForm?.markAsTouched(); // Mark the form as touched
        travelerForm?.updateValueAndValidity(); // Update the validity state
        fixture.detectChanges();

        expect(button.disabled).toBeFalse();
      });

      it('should call onGoToNext() when the "Next" button is clicked', () => {
        spyOn(component, "onGoToNext");

        // Ensure the form is valid
        component.subscriptionSteperForms
          .get("travelerInformationForms")
          ?.setErrors(null);
        fixture.detectChanges();

        const button = fixture.debugElement.query(
          By.css("#btn-save"),
        ).nativeElement;
        button.click();

        expect(component.onGoToNext).toHaveBeenCalled();
      });
    });
  });
});
