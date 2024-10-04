import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AzVoyageComponent } from "./az-voyage.component";
import { RouterTestingModule } from "@angular/router/testing";
import { Router } from "@angular/router";
import { PATH_QUOTES } from "&app/@core/utils";
import { MatStepperModule } from "@angular/material/stepper";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import {
  TranslateLoader,
  TranslateModule,
  TranslateService,
} from "@ngx-translate/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { AzVoyageFormsComponent } from "./az-voyage-forms/az-voyage-forms.component";
import { AzVoyageViewsComponent } from "./az-voyage-views/az-voyage-views.component";
import { QuoteCustomerStepperComponent } from "../quote-customer-stepper/quote-customer-stepper.component";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { mockData } from "&app/@core/utils/mocks/dialog-mocks";
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialog,
} from "@angular/material/dialog";
<<<<<<< HEAD
=======

>>>>>>> b21350b0 (fix(clean-code): fixing slint warning)
import { DatePipe } from "@angular/common";
import { NO_ERRORS_SCHEMA } from "@angular/core";
import { of } from "rxjs";
import { MatSelectModule } from "@angular/material/select";

export class FakeLoader implements TranslateLoader {
  getTranslation(lang: string) {
    console.log(lang);
    return of({}); // Return an empty object or mock translations
  }
}

describe("AzVoyageComponent", () => {
  let component: AzVoyageComponent;
  let fixture: ComponentFixture<AzVoyageComponent>;
  let router: Router;
  let translateService: TranslateService;
<<<<<<< HEAD

=======
>>>>>>> b21350b0 (fix(clean-code): fixing slint warning)
  let formBuilder: FormBuilder;
  beforeEach(async () => {
    // Create a mock dialog service
    const dialogSpy = jasmine.createSpyObj("MatDialog", ["open"]);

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
        TranslateService,
        { provide: MatDialog, useValue: dialogSpy },
        { provide: MAT_DIALOG_DATA, useValue: mockData },
      ],
      imports: [
        RouterTestingModule,
        MatStepperModule,
        ReactiveFormsModule,
        HttpClientTestingModule,
        MatFormFieldModule,
        MatInputModule,
        MatDialogModule,
        MatSelectModule,

        BrowserAnimationsModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: FakeLoader, // Fake loader for testing
          },
        }),
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AzVoyageComponent);
    component = fixture.componentInstance;
    translateService = TestBed.inject(TranslateService);
    TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    formBuilder = TestBed.inject(FormBuilder);

    component.quoteVoyageForms = formBuilder.group({
      customerEtudesForms: formBuilder.group({
        firstName: ["", Validators.required],
        lastName: ["", Validators.required],
        emailID: ["", [Validators.required, Validators.email]],
        phoneNumber: ["", Validators.required],
      }),

      vayageSubscriptionForms: formBuilder.group({
        eturnDate: ["", Validators.required],
        departureDate: ["", Validators.required],
        dateOfBirth: ["", Validators.required],
        travelDestination: ["", Validators.required],
      }),
      quoteVoyageViewFroms: formBuilder.group({
        productFormControl: [""],
        premiumFormControl: [""],
        deathFormControl: [""],
        disabilityFormControl: [""],
        medicalFormControl: [""],
        effdateFormControl: [""],
        enddateFormControl: [""],
      }),
    });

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
