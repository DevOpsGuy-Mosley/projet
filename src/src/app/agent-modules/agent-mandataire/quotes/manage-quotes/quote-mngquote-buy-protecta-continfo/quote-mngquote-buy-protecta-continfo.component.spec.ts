import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyProtectaContinfoComponent } from "./quote-mngquote-buy-protecta-continfo.component";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { DatePipe } from "@angular/common";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { MatDialogModule } from "@angular/material/dialog";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { CustomDateAdapter } from "&app/@shares/mocks/CustomDateAdapterL";
import { MAT_DATE_FORMATS, DateAdapter } from "@angular/material/core";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { MatDatepickerModule } from "@angular/material/datepicker";

describe("QuoteMngquoteBuyProtectaContinfoComponent", () => {
  let component: QuoteMngquoteBuyProtectaContinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyProtectaContinfoComponent>;
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyProtectaContinfoComponent],
      providers: [
        DatePipe,
        QuoteServiceService,
        QuoteBuyServiceService,
        { provide: MAT_DATE_FORMATS, useValue: {} },
        { provide: DateAdapter, useClass: CustomDateAdapter },
      ],
      imports: [
        MatDialogModule,
        HttpClientTestingModule,
        MatFormFieldModule,
        MatInputModule,
        ReactiveFormsModule,
        MatDatepickerModule,
        FormsModule,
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
      QuoteMngquoteBuyProtectaContinfoComponent,
    );
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);
    component.quoteManagerSteperForms = formBuilder.group({
      contractInfoForms: formBuilder.group({
        numAnualPremium: ["", Validators.required],
        numGuranteedCapital: ["", Validators.required],
        ddnEffectiveDate: ["", Validators.required],
        ddnDueDate: [""],
      }),
    });
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
