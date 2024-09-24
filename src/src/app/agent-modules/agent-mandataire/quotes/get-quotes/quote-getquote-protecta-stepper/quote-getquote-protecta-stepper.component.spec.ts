import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteProtectaStepperComponent } from "./quote-getquote-protecta-stepper.component";
import { CustomerShareService } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { LifequotecalcprotServiceService } from "&app/agent-modules/services/lifequotecalcprot-service.service";
import { MatDialogModule, MatDialog } from "@angular/material/dialog";
import { TranslationService } from "&app/@core/utils";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatStepperModule } from "@angular/material/stepper";
import { RouterTestingModule } from "@angular/router/testing";
import { DatePipe } from "@angular/common";
import { QuoteCustomerStepperComponent } from "../quote-customer-stepper/quote-customer-stepper.component";
import { QuoteGetquoteProtectaSubscriptionComponent } from "../quote-getquote-protecta-subscription/quote-getquote-protecta-subscription.component";
import { QuoteGetquoteProtectaViewquoteComponent } from "../quote-getquote-protecta-viewquote/quote-getquote-protecta-viewquote.component";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
} from "@ngx-translate/core";
import { ToastModule } from "primeng/toast";
import { CustomDateAdapter } from "&app/@shares/mocks/CustomDateAdapterL";
import { MAT_DATE_FORMATS, DateAdapter } from "@angular/material/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatIconModule } from "@angular/material/icon";
import { MatSelectModule } from "@angular/material/select";
import { MatDatepickerModule } from "@angular/material/datepicker";

describe("QuoteGetquoteProtectaStepperComponent", () => {
  let component: QuoteGetquoteProtectaStepperComponent;
  let fixture: ComponentFixture<QuoteGetquoteProtectaStepperComponent>;
  const matDialogSpy = jasmine.createSpyObj("MatDialog", ["open"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        QuoteGetquoteProtectaStepperComponent,
        QuoteCustomerStepperComponent,
        QuoteGetquoteProtectaSubscriptionComponent,
        QuoteGetquoteProtectaViewquoteComponent,
      ],
      providers: [
        LifequotecalcprotServiceService,
        CustomerShareService,
        TranslationService,
        DatePipe,
        { provide: MatDialog, useValue: matDialogSpy },
        { provide: MAT_DATE_FORMATS, useValue: {} },
        { provide: DateAdapter, useClass: CustomDateAdapter },
      ],
      imports: [
        MatDialogModule,
        MatStepperModule,
        HttpClientTestingModule,
        RouterTestingModule,
        NoopAnimationsModule,
        MatFormFieldModule,
        MatInputModule,
        ReactiveFormsModule,
        MatSelectModule,
        MatDatepickerModule,
        MatIconModule,
        ToastModule,
        FormsModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
      teardown: { destroyAfterEach: false },
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteProtectaStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
