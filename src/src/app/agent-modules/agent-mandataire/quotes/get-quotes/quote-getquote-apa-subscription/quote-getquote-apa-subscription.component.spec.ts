import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteApaSubscriptionComponent } from "./quote-getquote-apa-subscription.component";
import { UserService } from "&app/@core/services/user-service";
import { CustomerShareService } from "&app/@shares";
import { NonlifequotecalcapaServiceService } from "&app/agent-modules/services/nonlifequotecalcapa-service.service";
import { DatePipe, CurrencyPipe } from "@angular/common";
import {
  MatLegacyDialogRef as MatDialogRef,
  MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA,
  MatLegacyDialogModule as MatDialogModule,
} from "@angular/material/legacy-dialog";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { DateAdapter, MAT_DATE_FORMATS } from "@angular/material/core";
import { RouterTestingModule } from "@angular/router/testing";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";
import { MatSelectModule } from "@angular/material/select";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatIconModule } from "@angular/material/icon";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { CustomDateAdapter } from "&app/@shares/mocks/CustomDateAdapterL";

describe("QuoteGetquoteApaSubscriptionComponent", () => {
  let component: QuoteGetquoteApaSubscriptionComponent;
  let fixture: ComponentFixture<QuoteGetquoteApaSubscriptionComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteApaSubscriptionComponent],
      providers: [
        DatePipe,
        NonlifequotecalcapaServiceService,
        CurrencyPipe,
        CustomerShareService,
        DateAdapter,
        UserService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: MAT_DATE_FORMATS, useValue: {} },
        { provide: DateAdapter, useClass: CustomDateAdapter },
      ],
      imports: [
        MatDialogModule,
        HttpClientTestingModule,
        RouterTestingModule,
        NoopAnimationsModule,
        MatSelectModule,
        MatDatepickerModule,
        MatIconModule,
        MatFormFieldModule,
        ReactiveFormsModule,
        FormsModule,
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
    fixture = TestBed.createComponent(QuoteGetquoteApaSubscriptionComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);

    component.quoteApaForms = formBuilder.group({
      aPASubscriptionForms: formBuilder.group({
        primaryactFormControl: ["", Validators.required],
        manualworkFormControl: ["", Validators.required],
        prosportFormControl: ["No"],
        illnessFormControl: ["No"],
        deathFormControl: ["", Validators.required],
        disabilityFormControl: [""],
        medexpFormControl: [""],
        effdateFormControl: [""],
        personalaccinsFormControl: ["No"],
        terminationFormControl: ["No"],
        reasonFormControl: [""],
      }),
    });

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
