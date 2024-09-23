import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyAutoPaysummaryComponent } from "./quote-mngquote-buy-auto-paysummary.component";
import { DatePipeTransformService } from "&app/@core/services/datePipe-transform-service";
import { UserService } from "&app/@core/services/user-service";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { CurrencyPipe, DatePipe } from "@angular/common";
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule,
} from "@angular/material/dialog";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { DateAdapter, MAT_DATE_FORMATS } from "@angular/material/core";
import { RouterTestingModule } from "@angular/router/testing";
import { ActivatedRoute } from "@angular/router";
import { of } from "rxjs";
import { PaymentContext } from "&app/@core/utils/payment-context";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatSelectModule } from "@angular/material/select";
import { CustomDateAdapter } from "../../../../../@shares/mocks/CustomDateAdapterL";
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";

describe("QuoteMngquoteBuyAutoPaysummaryComponent", () => {
  let component: QuoteMngquoteBuyAutoPaysummaryComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyAutoPaysummaryComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyAutoPaysummaryComponent],
      providers: [
        QuoteBuyServiceService,
        QuoteServiceService,
        CurrencyPipe,
        UserService,
        DatePipe,
        DateAdapter,
        DatePipeTransformService,
        PaymentContext,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: MAT_DATE_FORMATS, useValue: {} },
        { provide: DateAdapter, useClass: CustomDateAdapter },
        {
          provide: ActivatedRoute,
          useValue: {
            params: of({ id: "123" }), // Mock route params
            queryParams: of({ query: "test" }), // Mock query params
            data: of({ someData: "mockData" }), // Mock route data (if used)
          },
        },
      ],
      imports: [
        MatDialogModule,
        HttpClientTestingModule,
        RouterTestingModule,
        ReactiveFormsModule,
        FormsModule,
        NoopAnimationsModule,
        MatFormFieldModule,
        MatSelectModule,
        MatInputModule,
        MatDatepickerModule,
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
    fixture = TestBed.createComponent(QuoteMngquoteBuyAutoPaysummaryComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);
    component.quoteAutoSteperForms = formBuilder.group({
      autopaySummaryForms: formBuilder.group({
        offernameFormControl: [""],
        amtFormControl: [""],
        memfeeFormControl: [""],
        totamtFormControl: [""],
        agencycodeFormControl: [""],
        reeciptidFormControl: [""],
        paymntFormControl: ["", Validators.required],
        paymentmethodFormControl: ["", Validators.required],
        phoneNoFormControl: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
      }),
    });
    fixture.detectChanges();
  });

  it("should create  xxx", () => {
    expect(component).toBeTruthy();
  });
});
