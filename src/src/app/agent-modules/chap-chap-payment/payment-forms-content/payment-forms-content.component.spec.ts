import { ComponentFixture, TestBed } from "@angular/core/testing";

import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { PaymentFormsContentComponent } from "./payment-forms-content.component";
import { MatDialog, MatDialogModule } from "@angular/material/dialog";
import { HttpClientJsonpModule } from "@angular/common/http";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { UserService } from "&app/@core/services/user-service";
import { SubscriptionService } from "&app/agent-modules/services/chap-chap/subscription/subscription.service";
import { DatePipe } from "@angular/common";

describe("PaymentFormsContentComponent", () => {
  let component: PaymentFormsContentComponent;
  let fixture: ComponentFixture<PaymentFormsContentComponent>;
  const dialogMock = jasmine.createSpyObj("MatDialog", ["open"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PaymentFormsContentComponent],
      providers: [
        FormBuilder,
        DatePipe,
        UserService,
        SubscriptionService,
        { provide: MatDialog, useValue: dialogMock },
      ],
      imports: [MatDialogModule, HttpClientTestingModule],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentFormsContentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it('should return "req_field" when required error exists and field is touched or dirty', () => {
    const formBuilder: FormBuilder = TestBed.inject(FormBuilder);
    const formGroup: FormGroup = formBuilder.group({
      paymentNumber: ["", Validators.required],
    });
    component.chapChapForms = formGroup;

    const result = component.paymentNumberErrors;

    expect(result).toBe("req_field");
  });

  it('should return "phone_number_warning" when pattern error exists and field is touched or dirty', () => {
    const formBuilder: FormBuilder = TestBed.inject(FormBuilder);
    const formGroup: FormGroup = formBuilder.group({
      paymentNumber: [
        "123456451205",
        [Validators.required, Validators.pattern("[0-9]\\d{9}")],
      ],
    });
    component.chapChapForms = formGroup;

    const result = component.paymentNumberErrors;

    expect(result).toBe("phone_number_warning");
  });

  // Add more test cases for other scenarios as needed
});
