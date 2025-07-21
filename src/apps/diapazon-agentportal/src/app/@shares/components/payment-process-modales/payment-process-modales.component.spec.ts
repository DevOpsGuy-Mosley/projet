import {
  ComponentFixture,
  fakeAsync,
  TestBed,
  tick,
} from "@angular/core/testing";

import { PaymentProcessModalesComponent } from "./payment-process-modales.component";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { of, throwError } from "rxjs";
import {
  mockCheckPaymentStatusResponse,
  mockStartMobilePaymentResponse,
} from "&app/@shares/mocks/mocks-payment.mock";
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from "@angular/material/dialog";
import { TranslateModule } from "@ngx-translate/core";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { DatePipe } from "@angular/common";

const fakeStartPaymentResp = {
  purchaseinfo: "",
  code: 0,
  message: "QR en attente de SCAN",
  url: "https://pay.wave.com/c/cos-1ssr6yfk020wy?a=100&c=XOF&m=Allianz%20C%C3%B4te%20d%E2%80%99Ivoire%20Assurances",
  transactionID: "WSP8177241113Y115609",
  paiementID: "",
  mobile: "0556890013",
  orderId: "250.638670957503108696",
  amount: "100",
  provider: "",
  timestampp: "",
  status: "",
  montant: "",
  contact: "",
  token: "",
  reference: "",
  operator: "WaveCI",
};

const fakeCheckPaymentStatusRes = {
  code: 0,
  message: "SUCCESS PAYMENT",
  montant: "100",
  amount: "100",
  orderId: "250.638670957503108696",
  transactionID: "WSP8177241113Y115609",
  paiementID: "THAILFKNKND7T4PXJ",
  mobile: "0556890013",
  date: "2024-11-13 11:56:09",
  operator: "WaveCI",
};

describe("PaymentProcessModalesComponent", () => {
  let component: PaymentProcessModalesComponent;
  let fixture: ComponentFixture<PaymentProcessModalesComponent>;
  let quoteBuyService: jasmine.SpyObj<QuoteBuyServiceService>;
  let fakeQuoteBuyServiceService: QuoteBuyServiceService;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    fakeQuoteBuyServiceService = jasmine.createSpyObj(
      "QuoteBuyServiceService",
      {
        startMobilePayment: of(fakeStartPaymentResp),
        getCheckPaymentStatus: of(fakeCheckPaymentStatusRes),
      },
    );

    await TestBed.configureTestingModule({
      declarations: [PaymentProcessModalesComponent],
      providers: [
        DatePipe,
        {
          provide: QuoteBuyServiceService,
          useValue: fakeQuoteBuyServiceService,
        },
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],

      imports: [
        BrowserAnimationsModule,
        MatDialogModule,
        TranslateModule.forRoot(),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentProcessModalesComponent);
    component = fixture.componentInstance;
    quoteBuyService = TestBed.inject(
      QuoteBuyServiceService,
    ) as jasmine.SpyObj<QuoteBuyServiceService>;

    if (component.intervalSubscription) {
      component.intervalSubscription.unsubscribe();
    }
    clearTimeout(component.timeoutId);
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  describe("should handle startMobilePayment executing like hoping", () => {
    it("should handle successful payment", () => {
      quoteBuyService.startMobilePayment.and.returnValue(
        of(mockStartMobilePaymentResponse),
      );

      component.isOrange = false; // Set conditions
      component.isWave = true; // Set wave payment flag

      component.startMobilePayment();

      expect(component.isStartMobilePayment).toBeTrue();
      expect(component.isStartMobilePaymentSucess).toBeTrue();
      expect(component.isPaymentFailed).toBeFalse();
      expect(component.waveScannerUrl).toBe(mockStartMobilePaymentResponse.url);
      expect(component.getChapChapContratNumber.paymentRef).toBe(
        mockStartMobilePaymentResponse.transactionID,
      );
    });
  });

  it("should handle incorrect OTP for Orange", () => {
    component.isOrange = true;
    mockStartMobilePaymentResponse.message = "CODE OTP INCORRECT";

    quoteBuyService.startMobilePayment.and.returnValue(
      of(mockStartMobilePaymentResponse),
    );

    component.startMobilePayment();

    expect(component.invalidOTP).toBeTrue();
    expect(component.isStartOrangePayment).toBeFalse();
  });

  it("should call getCheckPaymentStatus with correct referenceData", () => {
    component.isOrange = true;
    mockStartMobilePaymentResponse.message = "CODE VAlide";
    quoteBuyService.startMobilePayment.and.returnValue(
      of(mockStartMobilePaymentResponse),
    );

    const getCheckPaymentStatusSpy = spyOn(component, "getCheckPaymentStatus");

    component.startMobilePayment();

    const expectedReferenceData = {
      paymentRef: mockStartMobilePaymentResponse.transactionID,
    };
    expect(component.invalidOTP).toBeFalse();
    expect(getCheckPaymentStatusSpy).toHaveBeenCalledWith(
      expectedReferenceData,
    );
    expect(getCheckPaymentStatusSpy).toHaveBeenCalledTimes(1);
  });

  it("should call getCheckPaymentStatus with correct referenceData", () => {
    // Spy on the method
    const getCheckPaymentStatusSpy = spyOn(component, "getCheckPaymentStatus");

    // Mock the quoteBuyService to return a successful response
    quoteBuyService.startMobilePayment.and.returnValue(
      of(mockStartMobilePaymentResponse),
    );

    // Trigger the startMobilePayment method
    component.isOrange = false;
    component.startMobilePayment();

    // Expected referenceData based on the mockResponse
    const expectedReferenceData = {
      paymentRef: mockStartMobilePaymentResponse.transactionID,
    };

    // Check if getCheckPaymentStatus was called with the expected referenceData
    expect(getCheckPaymentStatusSpy).toHaveBeenCalledWith(
      expectedReferenceData,
    );
    expect(getCheckPaymentStatusSpy).toHaveBeenCalledTimes(1); // Ensure it was called exactly once
  });

  it("should handle payment error", () => {
    quoteBuyService.startMobilePayment.and.returnValue(
      throwError(() => new Error("Payment failed")),
    ); // Mock error

    component.startMobilePayment();

    expect(component.isPaymentFailed).toBeTrue();
  });

  describe("should handle startMobilePayment executing like hoping", () => {
    //  // Test successful response
    it("should handle successful payment status check", fakeAsync(() => {
      quoteBuyService.getCheckPaymentStatus.and.returnValue(
        of(mockCheckPaymentStatusResponse),
      );

      const paymentRef = { paymentRef: "SPMOMO-5690240911d160635" };

      // Spy on methods that are expected to be called
      const getContratNumberLifeSpy = spyOn(component, "getContratNumberLife");
      const postStartCommitionMobilePaymentSpy = spyOn(
        component,
        "postStartCommitionMobilePayment",
      );
      // const unsubscribeSpy = spyOn(
      //   component.intervalSubscription,
      //   "unsubscribe",
      // );

      // Call the method
      component.getCheckPaymentStatus(paymentRef);

      // Simulate passage of time for the interval and timeout
      tick(5000); // Fast-forward by 5 seconds for the first interval check

      // Check that the service was called with the correct parameters
      expect(quoteBuyService.getCheckPaymentStatus).toHaveBeenCalledWith(
        paymentRef,
      );

      // Check the success flags and method calls
      expect(component.isCheckPaymentStatusSucess).toBeTrue();
      expect(component.isPaymentFailed).toBeFalse();
      expect(getContratNumberLifeSpy).toHaveBeenCalled();
      expect(postStartCommitionMobilePaymentSpy).toHaveBeenCalledWith({
        paymentID: "9905732411",
        orderID: "281.638555956701344229",
        paymentRef: "SPMOMO-7225240703D092817",
      });
      // expect(unsubscribeSpy).toHaveBeenCalled();

      // Fast-forward to the timeout
      tick(component.oneMinutsThirtythree);
      expect(component.isTimeout).toBeFalse(); // Ensure no timeout as the payment succeeded
    }));
  });
});
