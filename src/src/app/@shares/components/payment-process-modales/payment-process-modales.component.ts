import { PaymentMethodeResponse } from "&app/@shares/models/payment.module";
import {
  StartMobilePaymentDto,
  StartPaymentResp,
} from "&app/@shares/models/sycapay";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { Component, Inject, OnInit } from "@angular/core";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { Subscription, interval } from "rxjs";

interface PaymentProcessData {
  formValues: any;
  numeroCotation: string;
  response: {
    orderID: string;
    ussdOrange: string;
    ussdMtn: string;
  };
  paymentmethodeData: PaymentMethodeResponse;
}
@Component({
  selector: "app-payment-process-modales",
  templateUrl: "./payment-process-modales.component.html",
  styleUrls: ["./payment-process-modales.component.scss"],
})
export class PaymentProcessModalesComponent implements OnInit {
  private intervalSubscription: Subscription;
  private counter = 0;

  isOrange: boolean;
  isWave: boolean;
  isMoov: boolean;
  isMtn: boolean;
  isStartMobilePaymentSucess = false;
  isCheckPaymentStatusFailed = false;
  isStartMobilePayment = false;
  isPaymentFailed = false;
  otpOrange: { otp: string };
  isValeblePaymentStatus = false;
  isCheckPaymentStatusSucess = false;
  isFileGenerationFailed = false;
  isFileGenerationSuccess = false;
  isContractGenerated = false;
  isTimeout = false;
  waveScannerUrl: string;
  isAcceptInfo = false;
  emailAllianz = "azci-crc@this.emailAllianz.com";

  startMobilePaymentBaseData: { otp: number };

  contratNumberLife = {
    customerID: 0,
    quoteId: 0,
    paymentRef: "",
    subscriptionProductType: 0,
  };

  isStartOrangePayment = false;

  startPaymentData: StartMobilePaymentDto;
  timeoutId: any;
  contractNumber: number;
  paymentNumber: string;
  estimatedTime = 1000;
  endTime = 80000;
  minutes: number;
  seconds: number;

  getChapChapContratNumber = {
    numeroCotation: "",
    paymentRef: "",
    subscriptionProductType: 0,
  };
  constructor(
    private quoteBuyService: QuoteBuyServiceService,
    public dialogRef: MatDialogRef<PaymentProcessModalesComponent>,
    @Inject(MAT_DIALOG_DATA)
    public data: PaymentProcessData,
  ) {}

  ngOnInit() {
    console.log("data", this.data);
    console.log(
      "isTimeout && !isValeblePaymentStatus",
      this.isTimeout && !this.isValeblePaymentStatus,
    );
    const { formValues, numeroCotation } = this.data;
    this.getChapChapContratNumber.numeroCotation = numeroCotation;
    console.log("numeroCotation", numeroCotation);
    this.paymentNumber = formValues.paymentForms.paymentNumber;

    const { isOrange, isWave, isMoov, isMtn } = this.data.paymentmethodeData;
    this.isOrange = isOrange;
    this.isWave = isWave;
    this.isMoov = isMoov;
    this.isMtn = isMtn;
    this.handleEstimatedTime();
    if (!isOrange) {
      this.startMobilePayment();
    }
  }

  onClose() {
    this.dialogRef.close();
  }

  handleEstimatedTime() {
    this.timeoutId = setInterval(() => {
      this.endTime = this.endTime - this.estimatedTime++;
      const totalSeconds = Math.floor(this.endTime / 1000);
      this.minutes = Math.floor(totalSeconds / 60);
      this.seconds = totalSeconds % 60;
    }, 1000);
  }

  goBack() {
    this.isOrange = false;
    this.onClose();
    clearTimeout(this.timeoutId);
    this.intervalSubscription.unsubscribe();
  }

  onAcceptInfo() {
    this.isMtn = false;
    this.isWave = false;
    this.isMoov = false;
  }

  onStartOrangePayment(data: { otp: string }) {
    this.otpOrange = data;
    this.startMobilePayment();
    this.isStartOrangePayment = true;
  }

  handleStartPaymentData() {
    const { formValues, response } = this.data;
    const fullName = formValues.subscriptionForms.fullName;
    this.paymentNumber = formValues.paymentForms.paymentNumber;
    this.startPaymentData = {
      telephone: this.paymentNumber,
      name: fullName,
      pname: fullName,
      montant: "5",
      currency: "XOF",
      numcommande: response.orderID,
      productType: 2,
      paymentMethodType: 0,
    };

    if (this.isWave) {
      this.startPaymentData.operateurs = "WaveSN";
      this.startPaymentData.pays = "CI";
    }

    if (this.isOrange) {
      this.startPaymentData.otp = Number(this.otpOrange.otp);
    }
  }

  startMobilePayment() {
    this.handleStartPaymentData();
    this.isStartMobilePayment = true;
    this.quoteBuyService.startMobilePayment(this.startPaymentData).subscribe({
      next: (data: StartPaymentResp) => {
        this.isStartMobilePaymentSucess = true;
        this.isPaymentFailed = false;
        if (this.isWave) {
          this.waveScannerUrl = data.url;
        }
        const referenceData = { paymentRef: data.transactionID };

        this.getChapChapContratNumber.paymentRef = data.transactionID;
        console.log("getChapChapContratNumber", this.getChapChapContratNumber);
        this.getCheckPaymentStatus(referenceData);
      },
      error: () => {
        this.isPaymentFailed = true;
      },
    });
  }

  getCheckPaymentStatus(checkPaymentStatusData: { paymentRef: string }) {
    this.intervalSubscription = interval(5000).subscribe(() => {
      this.quoteBuyService
        .getCheckPaymentStatus(checkPaymentStatusData)
        .subscribe({
          next: (response: { code: number }) => {
            this.isCheckPaymentStatusSucess = true;
            this.isPaymentFailed = false;
            if (response.code === 0) {
              clearTimeout(this.timeoutId);
              this.isValeblePaymentStatus = true;
              this.isStartOrangePayment = false;
              this.intervalSubscription.unsubscribe();
              this.getContratNumberLife();
              return;
            }
          },
          error: () => {
            this.isPaymentFailed = true;
            clearTimeout(this.timeoutId);
            this.isStartMobilePaymentSucess = false;
            this.intervalSubscription.unsubscribe();
          },
        });

      this.counter++;
    });

    setTimeout(() => {
      this.intervalSubscription.unsubscribe();
      clearTimeout(this.timeoutId);
      if (!this.isValeblePaymentStatus) {
        this.isTimeout = true;
      }
    }, 80000);
  }

  isValidatPaymentInfosDisplayed(): boolean {
    return (
      this.isValeblePaymentStatus || this.isPaymentFailed || this.isTimeout
    );
  }

  getContratNumberLife() {
    // this.contratNumberLife.customerID =
    //   this.sycapayPaymentValueFrmForms.customerID;

    // this.contratNumberLife.subscriptionProductType =
    //   this.sycapayPaymentValueFrmForms.productType;

    // this.contratNumberLife.quoteId = Number(
    //   this.sycapayPaymentValueFrmForms.quoteId,
    // );

    console.log("getChapChapContratNumber", this.getChapChapContratNumber);

    setTimeout(() => {
      this.quoteBuyService
        .getChapChapContratNumber(this.getChapChapContratNumber)
        .subscribe({
          next: (resp: { apiStatus: boolean; contractNumber: number }) => {
            if (resp.apiStatus) {
              this.isContractGenerated = true;

              this.contractNumber = resp.contractNumber;
            }
          },
          error: () => {
            this.isFileGenerationFailed = true;
          },
        });
    }, 2000);
  }

  isTimeRemaining() {
    return this.isOrange
      ? this.isStartOrangePayment
      : !this.isCheckPaymentStatusSucess || !this.isPaymentFailed;
  }
  onGenerationSuccess() {
    this.onClose();
  }
}
