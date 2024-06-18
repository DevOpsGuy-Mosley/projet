import {
  StartMobilePaymentDto,
  StartPaymentResp,
} from "&app/@shares/models/sycapay";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { Component, Inject, OnInit } from "@angular/core";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { Subscription, interval } from "rxjs";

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

  startPaymentData: StartMobilePaymentDto;
  contractNumber: number;
  estimatedTime = 1000;
  endTime = 80000;
  minutes: number;
  seconds: number;
  constructor(
    private quoteBuyService: QuoteBuyServiceService,
    public dialogRef: MatDialogRef<PaymentProcessModalesComponent>,
    @Inject(MAT_DIALOG_DATA)
    public data: any,
  ) {}

  ngOnInit() {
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
    setInterval(() => {
      this.endTime = this.endTime - this.estimatedTime++;
      const totalSeconds = Math.floor(this.endTime / 1000);
      this.minutes = Math.floor(totalSeconds / 60);
      this.seconds = totalSeconds % 60;
    }, 1000);
  }

  goBack() {
    this.isOrange = false;
    this.intervalSubscription.unsubscribe();
    this.onClose();
  }

  onAcceptInfo() {
    this.isMtn = false;
    this.isWave = false;
    this.isMoov = false;
  }

  onStartOrangePayment(data: { otp: string }) {
    this.otpOrange = data;
    this.startPaymentData.otp = Number(data.otp);
    this.startMobilePayment();
  }

  handleStartPaymentData() {
    this.startPaymentData = {
      telephone: "",
      name: "",
      pname: "",
      montant: "5",
      currency: "XOF",
      numcommande: "",
      productType: 0,
      paymentMethodType: 0,
    };

    if (this.isWave) {
      this.startPaymentData.operateurs = "WaveSN";
      this.startPaymentData.pays = "CI";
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
        this.contratNumberLife.paymentRef = data.transactionID;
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
              this.isValeblePaymentStatus = true;

              this.intervalSubscription.unsubscribe();
              this.getContratNumberLife();
              return;
            }
          },
          error: () => {
            this.isPaymentFailed = true;
            this.isStartMobilePaymentSucess = false;
            this.intervalSubscription.unsubscribe();
          },
        });

      this.counter++;
    });

    setTimeout(() => {
      this.intervalSubscription.unsubscribe();
      if (!this.isValeblePaymentStatus) {
        this.isTimeout = true;
      }
    }, 80000);
  }

  getContratNumberLife() {
    // this.contratNumberLife.customerID =
    //   this.sycapayPaymentValueFrmForms.customerID;

    // this.contratNumberLife.subscriptionProductType =
    //   this.sycapayPaymentValueFrmForms.productType;

    // this.contratNumberLife.quoteId = Number(
    //   this.sycapayPaymentValueFrmForms.quoteId,
    // );

    setTimeout(() => {
      this.quoteBuyService
        .getContratNumberLife(this.contratNumberLife)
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
  onGenerationSuccess() {
    this.onClose();
  }
}
