import { ComponentFixture, TestBed } from "@angular/core/testing";
import { QuoteGetquoteRetraiteSubscriptionComponent } from "./quote-getquote-retraite-subscription.component";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LifequotecalcServiceService } from "&app/agent-modules/services/lifequotecalc-service.service";
import {
  MatLegacyDialogRef as MatDialogRef,
  MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA,
  MatLegacyDialogModule as MatDialogModule,
} from "@angular/material/legacy-dialog";
import { DatePipe, CurrencyPipe } from "@angular/common";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { DateAdapter, MAT_DATE_FORMATS } from "@angular/material/core";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
} from "@ngx-translate/core";
import { MatSelectModule } from "@angular/material/select";
import { MatIconModule } from "@angular/material/icon";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { CustomDateAdapter } from "&app/@shares/mocks/CustomDateAdapterL";
import { MatRadioModule } from "@angular/material/radio";

describe("QuoteGetquoteRetraiteSubscriptionComponent", () => {
  let component: QuoteGetquoteRetraiteSubscriptionComponent;
  let fixture: ComponentFixture<QuoteGetquoteRetraiteSubscriptionComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteRetraiteSubscriptionComponent],
      providers: [
        CustomerServiceService,
        LifequotecalcServiceService,
        ValidateDateOfBirthService,
        DatePipe,
        CurrencyPipe,
        DateAdapter,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: MAT_DATE_FORMATS, useValue: {} },
        { provide: DateAdapter, useClass: CustomDateAdapter },
      ],
      imports: [
        MatDialogModule,
        HttpClientTestingModule,
        NoopAnimationsModule,
        MatSelectModule,
        MatIconModule,
        MatFormFieldModule,
        MatInputModule,
        MatRadioModule,
        MatDatepickerModule,
        ReactiveFormsModule,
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
    fixture = TestBed.createComponent(
      QuoteGetquoteRetraiteSubscriptionComponent,
    );
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);

    component.quoteRetraiteForm = formBuilder.group({
      retraiteSubscriptionForms: formBuilder.group({
        genderFormControl: ["", Validators.required],
        initcontrbtnFormControl: ["", Validators.required],
        dobFormControl: ["", Validators.required],
        ageFormControl: ["60", Validators.required],
        exstretFormControl: ["No"],
        currentcontrbtnFormControl: [""],
        newcontrbtnFormControl: ["10000"],
        monthlycontrbtnFormControl: ["10000", Validators.required],
        contrbtndateFormControl: [""],
        defndbnftFormControl: [""],
      }),
    });
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
