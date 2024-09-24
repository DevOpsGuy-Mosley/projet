import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyPaysummaryLifeComponent } from "./quote-mngquote-buy-paysummary-life.component";
import { UserService } from "&app/@core/services/user-service";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { DatePipe } from "@angular/common";
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule,
} from "@angular/material/dialog";
import { MessageService } from "primeng/api";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { DateAdapter, MAT_DATE_FORMATS } from "@angular/material/core";
import { PaymentContext } from "&app/@core/utils/payment-context";
import { RouterTestingModule } from "@angular/router/testing";
import { ActivatedRoute } from "@angular/router";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";
import { MatSelectModule } from "@angular/material/select";
import { ToastModule } from "primeng/toast";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { CustomDateAdapter } from "&app/@shares/mocks/CustomDateAdapterL";

describe("QuoteMngquoteBuyPaysummaryLifeComponent", () => {
  let component: QuoteMngquoteBuyPaysummaryLifeComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyPaysummaryLifeComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);
  let formBuilder: FormBuilder;
  beforeEach(async () => {
    const activatedRouteMock = jasmine.createSpyObj("ActivatedRoute", [
      "snapshot",
    ]);
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyPaysummaryLifeComponent],
      providers: [
        QuoteServiceService,
        QuoteBuyServiceService,
        CustomerServiceService,
        PaymentContext,
        RouterTestingModule,
        DatePipe,
        UserService,
        MessageService,
        DateAdapter,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: ActivatedRoute, useValue: activatedRouteMock },
        { provide: MAT_DATE_FORMATS, useValue: {} },
        { provide: DateAdapter, useClass: CustomDateAdapter },
      ],
      imports: [
        MatDialogModule,
        HttpClientTestingModule,
        NoopAnimationsModule,
        MatSelectModule,
        ToastModule,
        MatFormFieldModule,
        MatInputModule,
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
    fixture = TestBed.createComponent(QuoteMngquoteBuyPaysummaryLifeComponent);
    component = fixture.componentInstance;
    TestBed.inject(ActivatedRoute) as jasmine.SpyObj<ActivatedRoute>;
    formBuilder = TestBed.inject(FormBuilder);
    component.quoteManagerSteperForms = formBuilder.group({
      paySummaryForms: formBuilder.group({
        offername: ["", Validators.required],
        amt: ["", Validators.required],
        memfee: ["", Validators.required],
        totamt: ["", Validators.required],
        agencycode: ["", Validators.required],
        reeciptid: [""],
        paymnt: [""],
        paymentmethod: [""],
        phoneNo: [""],
        operatorfee: [""],
      }),
    });
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
