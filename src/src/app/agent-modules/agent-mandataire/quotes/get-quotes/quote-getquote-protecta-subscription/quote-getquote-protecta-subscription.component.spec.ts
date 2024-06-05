import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteProtectaSubscriptionComponent } from "./quote-getquote-protecta-subscription.component";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LifequotecalcprotServiceService } from "&app/agent-modules/services/lifequotecalcprot-service.service";
import { DatePipe } from "@angular/common";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { DateAdapter, MAT_DATE_FORMATS } from "@angular/material/core";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatIconModule } from "@angular/material/icon";
import { initialContributionValidator } from "&app/@core/utils/initialContributionValidator";
import { CustomDateAdapter } from "&app/@shares/mocks/CustomDateAdapterL";
import { MatDialogModule } from "@angular/material/dialog";
import { it } from "@faker-js/faker";

describe("QuoteGetquoteProtectaSubscriptionComponent", () => {
  let component: QuoteGetquoteProtectaSubscriptionComponent;
  let fixture: ComponentFixture<QuoteGetquoteProtectaSubscriptionComponent>;
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteProtectaSubscriptionComponent],
      providers: [
        CustomerServiceService,
        LifequotecalcprotServiceService,
        DatePipe,
        DateAdapter,
        ValidateDateOfBirthService,
        { provide: MAT_DATE_FORMATS, useValue: {} },
        { provide: DateAdapter, useClass: CustomDateAdapter },
      ],
      imports: [
        MatDialogModule,
        HttpClientTestingModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        ReactiveFormsModule,
        FormsModule,
        MatDatepickerModule,
        MatIconModule,
        NoopAnimationsModule,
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
      QuoteGetquoteProtectaSubscriptionComponent,
    );
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);
    component.quoteProtectaForms = formBuilder.group({
      protectaSubscriptionForms: formBuilder.group({
        genderFormControl: ["", Validators.required],
        initcontrbtnFormControl: [
          "",
          [Validators.required, initialContributionValidator],
        ],
        dobFormControl: ["", Validators.required],
      }),
    });
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
