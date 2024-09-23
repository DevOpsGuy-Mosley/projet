import { ComponentFixture, TestBed } from "@angular/core/testing";

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { PaymentFormsContentComponent } from "./payment-forms-content.component";
import { MatDialog, MatDialogModule } from "@angular/material/dialog";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { UserService } from "&app/@core/services/user-service";
import { SubscriptionService } from "&app/agent-modules/services/chap-chap/subscription/subscription.service";
import { DatePipe } from "@angular/common";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
} from "@ngx-translate/core";
import { CdkAccordionModule } from "@angular/cdk/accordion";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatDividerModule } from "@angular/material/divider";
import { GuarantieesIncludedViewComponent } from "&app/@shares/components/guarantiees-included-view/guarantiees-included-view.component";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { PaymentMethodeViewComponent } from "&app/@shares/components/payment-methode-view/payment-methode-view.component";
import { MatChipsModule } from "@angular/material/chips";

describe("PaymentFormsContentComponent", () => {
  let component: PaymentFormsContentComponent;
  let fixture: ComponentFixture<PaymentFormsContentComponent>;
  const dialogMock = jasmine.createSpyObj("MatDialog", ["open"]);
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        PaymentFormsContentComponent,
        GuarantieesIncludedViewComponent,
        PaymentMethodeViewComponent,
      ],
      providers: [
        DatePipe,
        UserService,
        SubscriptionService,
        { provide: MatDialog, useValue: dialogMock },
      ],
      imports: [
        BrowserAnimationsModule,
        ReactiveFormsModule,
        MatDialogModule,
        MatChipsModule,
        MatInputModule,
        MatFormFieldModule,
        HttpClientTestingModule,
        MatCheckboxModule,
        MatDividerModule,
        CdkAccordionModule,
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
    fixture = TestBed.createComponent(PaymentFormsContentComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);

    component.chapChapForms = formBuilder.group({
      paymentForms: formBuilder.group({
        acceptConditions: [""],
        acceptCorrectInfo: [""],
        paymentNumber: [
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

  it('should return "req_field" when required error exists and field is touched or dirty', () => {
    const phnPhoneNoControl = component.chapChapForms
      ?.get("paymentForms")
      ?.get("paymentNumber");

    // Set control to be invalid (required) and touched
    phnPhoneNoControl?.setValue("");
    phnPhoneNoControl?.markAsTouched();
    phnPhoneNoControl?.markAsDirty();

    const result = component.paymentNumberErrors;

    expect(result).toBe("req_field");
  });

  it('should return "phone_number_warning" when pattern error exists and field is touched or dirty', () => {
    const phnPhoneNoControl = component.chapChapForms
      ?.get("paymentForms")
      ?.get("paymentNumber");

    // Set control to be invalid (less than 10 digits) and touched
    phnPhoneNoControl?.setValue("12345");
    phnPhoneNoControl?.markAsTouched();
    phnPhoneNoControl?.markAsDirty();

    fixture.detectChanges(); // Trigger change detection

    expect(component.paymentNumberErrors).toBe("phone_number_warning");
  });

  // Add more test cases for other scenarios as needed
});
