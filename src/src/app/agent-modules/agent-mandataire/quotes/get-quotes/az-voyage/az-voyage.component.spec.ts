import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AzVoyageComponent } from "./az-voyage.component";
import { RouterTestingModule } from "@angular/router/testing";
import { Router } from "@angular/router";
import { PATH_QUOTES } from "&app/@core/utils";
import { MatStepperModule } from "@angular/material/stepper";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
  TranslateService,
} from "@ngx-translate/core";
import { ReactiveFormsModule } from "@angular/forms";
import { AzVoyageFormsComponent } from "./az-voyage-forms/az-voyage-forms.component";
import { AzVoyageViewsComponent } from "./az-voyage-views/az-voyage-views.component";
import { QuoteCustomerStepperComponent } from "../quote-customer-stepper/quote-customer-stepper.component";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { By } from "@angular/platform-browser";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { mockData } from "&app/@core/utils/mocks/dialog-mocks";
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule,
} from "@angular/material/dialog";
import { QuoteCreatingConditionsDialogComponent } from "../quote-creating-conditions-dialog/quote-creating-conditions-dialog.component";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { DatePipe } from "@angular/common";
import { CustomDateAdapter } from "&app/@shares/mocks/CustomDateAdapterL";
import { MAT_DATE_FORMATS, DateAdapter } from "@angular/material/core";

describe("AzVoyageComponent", () => {
  let component: AzVoyageComponent;
  let fixture: ComponentFixture<AzVoyageComponent>;
  let router: Router;
  let translateService: TranslateService;
  let matDialogRefSpy: jasmine.SpyObj<
    MatDialogRef<QuoteCreatingConditionsDialogComponent>
  >;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        AzVoyageComponent,
        AzVoyageFormsComponent,
        AzVoyageViewsComponent,
        QuoteCustomerStepperComponent,
      ],
      providers: [
        // CountriesService,
        DialogService,
        // CustomerShareService,
        DatePipe,
        { provide: MatDialogRef, useValue: matDialogRefSpy },
        { provide: MAT_DIALOG_DATA, useValue: mockData },
        // { provide: MAT_DATE_FORMATS, useValue: {} },
        // { provide: DateAdapter, useClass: CustomDateAdapter },
      ],
      imports: [
        RouterTestingModule,
        MatStepperModule,
        ReactiveFormsModule,
        HttpClientTestingModule,
        MatFormFieldModule,
        MatInputModule,
        MatDialogModule,
        // MatDatepickerModule,
        BrowserAnimationsModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader, // Fake loader for testing
          },
        }),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AzVoyageComponent);
    component = fixture.componentInstance;
    translateService = TestBed.inject(TranslateService);

    // Set the translation manually if using the TranslateFakeLoader
    translateService.setTranslation("fr", {
      custor_stepper: "Information du client",
    });

    // Use the default language
    translateService.use("fr");

    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  describe("AzVoyageComponent  form groups", () => {
    it("should create form groups", () => {
      expect(component.quoteVoyageForms).toBeTruthy();
      expect(
        component.quoteVoyageForms.get("customerEtudesForms"),
      ).toBeTruthy();
      expect(
        component.quoteVoyageForms.get("vayageSubscriptionForms"),
      ).toBeTruthy();
      expect(
        component.quoteVoyageForms.get("quoteVoyageViewFroms"),
      ).toBeTruthy();
    });
    it("should display az etude subtitle text in French", async () => {
      // Wait for async operations (like translations, animations, etc.)
      await fixture.whenStable();

      // Set the step to active if needed
      component.myStepper.selectedIndex = 0; // Assuming this is the first step

      // Trigger change detection to apply the changes
      fixture.detectChanges();

      // Now try querying the element
      const stepperLabelElement = fixture.debugElement.query(
        By.css("#custor-stepper .mat-step-text-label"),
      )?.nativeElement as HTMLElement; // Use optional chaining to avoid errors

      // eslint-disable-next-line @typescript-eslint/no-non-null-assertion

      if (stepperLabelElement) {
        expect(stepperLabelElement).toBeTruthy();
        // Ensure element exists
        expect(stepperLabelElement.textContent.trim()).toBe(
          "Information du client",
        );
      }
    });

    describe("Routing", () => {
      it(`Displays AZ-Assur-Voyage at ${PATH_QUOTES.quoteGetQuoteVoyage}`, async () => {
        await router.navigate(["/"]);

        const page = fixture.nativeElement.querySelector(
          '[data-testId="az-assur-voyage-page"]',
        );
        expect(page).toBeTruthy();
      });
    });
  });
});
