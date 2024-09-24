import { ComponentFixture, TestBed } from "@angular/core/testing";
import { QuoteGetquoteSolidasSubscriptionComponent } from "./quote-getquote-solidas-subscription.component";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LifequotecalcServiceService } from "&app/agent-modules/services/lifequotecalc-service.service";
import { DatePipe, CurrencyPipe } from "@angular/common";
import { CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { MatDialogModule } from "@angular/material/dialog";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { DateAdapter, MAT_DATE_FORMATS } from "@angular/material/core";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
} from "@ngx-translate/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { CustomDateAdapter } from "&app/@shares/mocks/CustomDateAdapterL";
import { MatSelectModule } from "@angular/material/select";

describe("QuoteGetquoteSolidasSubscriptionComponent", () => {
  let component: QuoteGetquoteSolidasSubscriptionComponent;
  let fixture: ComponentFixture<QuoteGetquoteSolidasSubscriptionComponent>;
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteSolidasSubscriptionComponent],
      providers: [
        CustomerServiceService,
        LifequotecalcServiceService,
        DatePipe,
        CurrencyPipe,
        ValidateDateOfBirthService,
        { provide: MAT_DATE_FORMATS, useValue: {} },
        { provide: DateAdapter, useClass: CustomDateAdapter },
      ],
      imports: [
        MatDialogModule,
        HttpClientTestingModule,
        NoopAnimationsModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatDatepickerModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      QuoteGetquoteSolidasSubscriptionComponent,
    );
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);

    component.quoteSolidasForm = formBuilder.group({
      formSolidasSubscription: formBuilder.group({
        genderFormControl: ["", Validators.required],
        initcontrbtnFormControl: ["", Validators.required],
        dobFormControl: ["", Validators.required],
        contlengthFormControl: ["", Validators.required],
        deathFormControl: ["", Validators.required],
        exstsolidasFormControl: [""],
        currentcontrbtnFormControl: [""],
        newcontrbtnFormControl: [""],
        monthlycontrbtnFormControl: [""],
        contrbtndateFormControl: [""],
        termsvgFormControl: [""],
      }),
    });
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
