import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyProtectaPaysumaryComponent } from "./quote-mngquote-buy-protecta-paysumary.component";
import { UserService } from "&app/@core/services/user-service";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { DatePipe } from "@angular/common";
import {
  MatLegacyDialogRef as MatDialogRef,
  MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA,
  MatLegacyDialogModule as MatDialogModule,
} from "@angular/material/legacy-dialog";
import { MessageService } from "primeng/api";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { DateAdapter, MAT_DATE_FORMATS } from "@angular/material/core";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";
import { PaymentContext } from "&app/@core/utils/payment-context";
import { MatSelectModule } from "@angular/material/select";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { CustomDateAdapter } from "&app/@shares/mocks/CustomDateAdapterL";
import { MatIconModule } from "@angular/material/icon";

describe("QuoteMngquoteBuyProtectaPaysumaryComponent", () => {
  let component: QuoteMngquoteBuyProtectaPaysumaryComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyProtectaPaysumaryComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyProtectaPaysumaryComponent],
      providers: [
        QuoteBuyServiceService,
        QuoteServiceService,
        DatePipe,
        CustomerServiceService,
        UserService,
        MessageService,
        PaymentContext,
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
        ReactiveFormsModule,
        MatIconModule,
        MatFormFieldModule,
        MatInputModule,
        // MatDatepickerModule,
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
      QuoteMngquoteBuyProtectaPaysumaryComponent,
    );
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);

    component.quoteManagerSteperForms = formBuilder.group({
      paySummaryForms: formBuilder.group({
        txtProductName: ["", Validators.required],
        numAmount: ["", [Validators.required]],
        numMembershipFee: ["", [Validators.required]],
        numOperatorFee: ["", Validators.required],
        numTotalAmount: ["", [Validators.required]],
        txtAgencyCode: ["", Validators.required],
        txtReciptId: [""],
        datePaymnt: ["", Validators.required],
        ddnPaymentMethod: ["", Validators.required],
        phnPhoneNo: [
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

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
