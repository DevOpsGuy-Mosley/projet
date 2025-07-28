import { PermissionManagerService } from "&app/@core/services/permission-manager/permission-manager.service";
import { UserService } from "&app/@core/services/user-service";
import { PATH_CHAP_CHAP, PATH_PLOLICIES } from "&app/@core/utils/pathsConfig";
import { UserModule } from "&app/@shares";
import { CONTACT_ALLIANZ, EMAIL_ALLIANZ } from "&app/@shares/constants";
import { Role } from "&app/@shares/models/role";
import {
  CheckChapChapPaymentResp,
  PaymentProcessData,
  StartCommitionMobilePaymentResp,
  StartMobilePaymentDto,
  StartPaymentResp,
} from "&app/@shares/models/sycapay";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { SUBSCRIPTION_PRODUCT_TYPE } from "&app/agent-modules/models";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { environment } from "&env/environment";
import { DatePipe } from "@angular/common";
import { Component, Inject, OnInit } from "@angular/core";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { Router } from "@angular/router";
import { Subscription, interval } from "rxjs";

@Component({
  selector: "app-payment-process-modales",
  templateUrl: "./payment-process-modales.component.html",
  styleUrls: ["./payment-process-modales.component.scss"],
})
export class PaymentProcessModalesComponent implements OnInit {
  intervalSubscription: Subscription;
  chapChapIntervalSubscription: Subscription;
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
  isRetrocommussionSeccess = false;
  isRetrocommussionFailed = false;
  isCheckChapChapPaymentStatusSucces = false;
  isCheckChapChapPaymentStatusFailed = false;
  isTimeout = false;
  isCheckChapChapPaymentStatusTimeout = false;
  waveScannerUrl: string;
  isAcceptInfo = false;
  emailAllianz = EMAIL_ALLIANZ;
  contactAllianz = CONTACT_ALLIANZ;
  startMobilePaymentBaseData: { otp: number };

  contratNumberLife = {
    customerID: 0,
    quoteId: 0,
    paymentRef: "",
    subscriptionProductType: SUBSCRIPTION_PRODUCT_TYPE.CHAP_CHAP_MOTOCYCLE,
  };

  isStartOrangePayment = false;
  invalidOTP = false;
  startPaymentData: StartMobilePaymentDto;
  timeoutId: any;
  contractNumber: number;
  paymentNumber: string;

  minutes: number;
  seconds: number;

  getChapChapContratNumber = {
    numeroCotation: "",
    paymentRef: "",
    subscriptionProductType: SUBSCRIPTION_PRODUCT_TYPE.CHAP_CHAP_MOTOCYCLE,
  };
  numeroCotation: string;
  premiumTotalPayer: string;
  paymentRef: string;
  checkChapChapPaymentData = {
    paymentRef: "",
    subscriptionProductType: SUBSCRIPTION_PRODUCT_TYPE.CHAP_CHAP_MOTOCYCLE,
  };
  paymentID: string;
  isChapChapCommission: boolean;

  startCommitionMobilePaymentResp: CheckChapChapPaymentResp;

  estimatedTime: number;
  endTime: number; // This will log "1 minutes and 40 seconds";
  thirteenSecondsToMillisecond = 13000;
  oneMinutsThirtythree = 80000;
  agentDetails: UserModule;
  dateToday: string;
  isChapChapMotocycleproductType: boolean;
  constructor(
    private readonly quoteBuyService: QuoteBuyServiceService,
    public dialogRef: MatDialogRef<PaymentProcessModalesComponent>,
    @Inject(MAT_DIALOG_DATA)
    public data: PaymentProcessData,
    private readonly basicLoaderService: BasicLoaderService,
    private readonly userService: UserService,
    private readonly router: Router,
    private readonly datepipe: DatePipe,
    private permissionManagerService: PermissionManagerService,
  ) {}

  ngOnInit() {
    const date = new Date();
    this.dateToday = this.datepipe.transform(date, "dd MMM yyyy HH:mm:ss");
    this.agentDetails = this.userService?.getUserInfos();
    const { formValues, numeroCotation, premiumTotalPayer } = this.data;
    this.premiumTotalPayer = premiumTotalPayer?.toString();
    this.numeroCotation = numeroCotation;
    this.getChapChapContratNumber.numeroCotation = numeroCotation;

    this.paymentNumber = formValues?.paymentForms?.paymentNumber;
    if (this.data.paymentmethodeData) {
      const { isOrange, isWave, isMoov, isMtn } = this.data.paymentmethodeData;
      this.isOrange = isOrange;
      this.isWave = isWave;
      this.isMoov = isMoov;
      this.isMtn = isMtn;

      if (!isOrange) {
        this.startMobilePayment();
      }
    }
  }

  onClose() {
    this.dialogRef.close();
  }

  handleEstimatedTime() {
    this.handleInitialeTime();
    this.timeoutId = setInterval(() => {
      this.endTime = this.endTime - this.estimatedTime++;
      const totalSeconds = Math.floor(this.endTime / 1000);
      this.minutes = Math.floor(totalSeconds / 60);
      this.seconds = totalSeconds % 60;
    }, 1000);
  }

  handleInitialeTime() {
    this.estimatedTime = 1000;
    this.endTime = 84000;
    this.minutes = 0;
    this.seconds = 0;
  }

  goBack() {
    this.onClose();
    this.intervalSubscription?.unsubscribe();
    this.chapChapIntervalSubscription?.unsubscribe();
    this.handleInitialeTime();
    clearTimeout(this.timeoutId);
  }

  onAcceptInfo() {
    this.isMtn = false;
    this.isWave = false;
    this.isMoov = false;
  }

  onStartOrangePayment(data: { otp: string }) {
    this.otpOrange = data;
    console.log("OTP received:", this.otpOrange);
    this.startMobilePayment();
    this.isStartOrangePayment = true;
  }

  handleStartPaymentData() {
    const { formValues, response, productType } = this.data;
    const fullName: string = formValues?.subscriptionForms?.fullName;
    this.paymentNumber = formValues?.paymentForms?.paymentNumber;
    this.startPaymentData = {
      telephone: this.paymentNumber,
      name: fullName,
      pname: fullName,
      montant: this.getCurrentPaymentAmount(),
      currency: "XOF",
      numcommande: response?.orderID ?? "",
      productType: productType,
      paymentMethodType: 0,
    };

    if (this.isWave) {
      this.startPaymentData.operateurs = "WaveSN";
      this.startPaymentData.pays = "CI";
    }

    if (this.isOrange) {
      this.startPaymentData.otp = this.otpOrange?.otp as unknown as number;
    }
  }

  getCurrentPaymentAmount() {
    return environment?.devChapChapPaymentAmount !== ""
      ? environment?.devChapChapPaymentAmount
      : this.premiumTotalPayer;
  }

  onPaymentReload() {
    this.isPaymentFailed = false;
    this.isStartMobilePayment = false;
    this.isStartMobilePaymentSucess = false;
    this.isCheckPaymentStatusSucess = false;
    this.isTimeout = false;
    this.handleInitialeTime();
    clearTimeout(this.timeoutId);
    this.intervalSubscription.unsubscribe();
    this.startMobilePayment();
  }

  startMobilePayment(): void {
    this.handleStartPaymentData();
    this.isStartMobilePayment = true;

    this.quoteBuyService.startMobilePayment(this.startPaymentData).subscribe({
      next: (data: StartPaymentResp) => this.handleMobilePaymentSuccess(data),
      error: () => this.handleMobilePaymentError(),
    });
  }

  private handleMobilePaymentSuccess(data: StartPaymentResp): void {
    this.isStartMobilePaymentSucess = true;
    this.isPaymentFailed = false;

    const referenceData = { paymentRef: data.transactionID };
    this.getChapChapContratNumber.paymentRef = data.transactionID;

    if (this.isOrange) {
      this.handleOrangePaymentResponse(data);
    } else {
      this.handleNonOrangePaymentResponse(data, referenceData);
    }
  }

  private handleMobilePaymentError(): void {
    this.isPaymentFailed = true;
  }

  private handleOrangePaymentResponse(data: StartPaymentResp): void {
    if (data.message === "CODE OTP INCORRECT") {
      this.invalidOTP = true;
      this.isStartOrangePayment = false;
      return;
    }

    if (data.code === 0) {
      this.invalidOTP = false;

      this.isCheckPaymentStatusSucess = true;

      this.isPaymentFailed = false;

      this.isChapChapMotocycleproductType =
        this.data.productType === SUBSCRIPTION_PRODUCT_TYPE.CHAP_CHAP_MOTOCYCLE;

      this.isValeblePaymentStatus = true;

      this.isStartOrangePayment = false;

      this.paymentID = data.paiementID;

      this.getChapChapContratNumber.paymentRef = data.transactionID;

      const paymentData = {
        paymentID: data.paiementID,
        orderID: data.orderId,
        paymentRef: data.transactionID,
      };

      if (this.isChapChapMotocycleproductType) {
        this.getContratNumberLife();
        this.isChapChapCommission = true;
      } else {
        this.getContratNumber();
        this.isChapChapCommission = false;
      }

      this.postStartCommitionMobilePayment(paymentData);
    } else {
      this.invalidOTP = true;
      this.isStartOrangePayment = false;
    }
  }

  private handleNonOrangePaymentResponse(
    data: StartPaymentResp,
    referenceData: { paymentRef: string },
  ): void {
    this.handleEstimatedTime();

    if (this.isWave) {
      this.waveScannerUrl = data.url;
    }

    this.getCheckPaymentStatus(referenceData);
  }

  getCheckPaymentStatus(checkPaymentStatusData: { paymentRef: string }) {
    this.intervalSubscription = interval(5000).subscribe(() => {
      this.quoteBuyService
        .getCheckPaymentStatus(checkPaymentStatusData)
        .subscribe({
          next: (response) => {
            this.isCheckPaymentStatusSucess = true;
            this.isPaymentFailed = false;
            if (response.code === 0) {
              clearTimeout(this.timeoutId);
              this.intervalSubscription.unsubscribe();

              this.isValeblePaymentStatus = true;
              this.isStartOrangePayment = false;
              this.paymentID = response.paiementID;
              const paymentData = {
                paymentID: response.paiementID,
                orderID: response.orderId,
                paymentRef: response.transactionID,
              };
              this.getChapChapContratNumber.paymentRef = response.transactionID;
              const { productType } = this.data;
              this.isChapChapMotocycleproductType =
                productType === SUBSCRIPTION_PRODUCT_TYPE.CHAP_CHAP_MOTOCYCLE;
              if (this.isChapChapMotocycleproductType) {
                this.getContratNumberLife();
                this.isChapChapCommission = true;
              } else {
                this.isChapChapCommission = false;
                this.getContratNumber();
              }
              this.postStartCommitionMobilePayment(paymentData);
              return null;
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
    }, this.oneMinutsThirtythree);
  }

  isValidatPaymentInfosDisplayed(): boolean {
    return (
      this.isValeblePaymentStatus || this.isPaymentFailed || this.isTimeout
    );
  }

  isPaymentInProgress(): boolean {
    const isFirstCondition =
      !this.isValeblePaymentStatus &&
      this.isCheckPaymentStatusSucess &&
      !this.isTimeout;

    return isFirstCondition;
  }

  isContractGeneratInProgress() {
    const isSecondCondition =
      !this.isContractGenerated &&
      this.isValeblePaymentStatus &&
      !this.isFileGenerationFailed &&
      !this.isTimeout;
    return isSecondCondition;
  }

  getContratNumberLife() {
    setTimeout(() => {
      this.basicLoaderService.handleBundleLoading(true);
      this.quoteBuyService
        .getChapChapContratNumber(this.getChapChapContratNumber)
        .subscribe({
          next: (resp: { apiStatus: boolean; contractNumber: number }) => {
            if (resp.apiStatus) {
              this.isContractGenerated = true;
              this.contractNumber = resp.contractNumber;

              this.basicLoaderService.handleBundleLoading(false);
            }
          },
          error: () => {
            this.isFileGenerationFailed = true;

            this.basicLoaderService.handleBundleLoading(false);
          },
        });
    }, 1000);
  }

  getContratNumber() {
    const { numeroCotation, quoteId, response, productType, customerID } =
      this.data;
    const contratNumberLife = {
      customerID: customerID,
      quoteId: quoteId,
      paymentRef: this.getChapChapContratNumber.paymentRef,
      subscriptionProductType: productType,
      numeroCotation: numeroCotation,
      paymentID: this.paymentID,
      orderID: response.orderID,
    };

    setTimeout(() => {
      this.quoteBuyService.getContratNumberLife(contratNumberLife).subscribe({
        next: (resp) => {
          const { apiResponse } = resp;
          this.contractNumber = Number(apiResponse?.data?.contractNumber);

          this.basicLoaderService.handleBundleLoading(false);

          if (resp.apiResponse.status === "Success") {
            this.isContractGenerated = true;
          } else if (resp.apiResponse.status === "Error") {
            this.isFileGenerationFailed = true;
            this.basicLoaderService.handleBundleLoading(false);
          }
        },
        error: () => {
          this.isFileGenerationFailed = true;

          this.basicLoaderService.handleBundleLoading(false);
        },
      });
    }, 2000);
  }

  postStartCommitionMobilePayment(paymentData: {
    paymentID: string;
    orderID: string;
    paymentRef: string;
  }) {
    setTimeout(() => {
      this.basicLoaderService.handleBundleLoading(true);
      const { productType, comPayer } = this.data;

      const startCommitiondata = {
        cotationNumber: this.numeroCotation,
        paymentID: paymentData.paymentID,
        orderID: paymentData.orderID,
        paymentRef: paymentData.paymentRef,
        isChapChapCommission: this.isChapChapCommission,
        taux: "",
        comPayer: comPayer ?? 0,
        subscriptionProductType: productType,
      };

      this.quoteBuyService
        .postStartCommitionMobilePayment(startCommitiondata)
        .subscribe({
          next: (data: StartCommitionMobilePaymentResp) => {
            const amount = data?.amount ?? data?.montant;
            this.isRetrocommussionSeccess = true;
            if (data.code === 0) {
              const result: CheckChapChapPaymentResp = {
                code: data?.code,
                status: data?.status,
                datetransfer: data?.datetransfer,
                service: "",
                montant: amount.toString(),
                referenceid: data?.referencetransfer,
                transactionid: data?.transactionid,
                contact: data?.contact,
                orderid: data?.orderID,
                details: data?.description,
              };

              this.startCommitionMobilePaymentResp = result;

              this.isCheckChapChapPaymentStatusSucces = true;
              this.isCheckChapChapPaymentStatusFailed = false;

              this.basicLoaderService.handleBundleLoading(false);
            } else if (data.code === 200) {
              const checkChapChapPaymentData = {
                paymentRef: data.orderID,
                subscriptionProductType: productType,
              };
              this.getCheckChapChapPaymentStatus(checkChapChapPaymentData);
            } else {
              this.isCheckChapChapPaymentStatusFailed = true;
              this.isCheckChapChapPaymentStatusSucces = false;
              this.basicLoaderService.handleBundleLoading(false);
            }
          },
          error: () => {
            this.isRetrocommussionFailed = true;
            this.basicLoaderService.handleBundleLoading(false);
          },
        });
    }, 1000);
  }

  getCheckChapChapPaymentStatus(checkChapChapPaymentData: {
    paymentRef: string;
    subscriptionProductType: number;
  }) {
    this.chapChapIntervalSubscription = interval(5000).subscribe(() => {
      this.quoteBuyService
        .getCheckChapChapPaymentStatus(checkChapChapPaymentData)
        .subscribe({
          next: (response) => {
            if (response.code === 0) {
              this.basicLoaderService.handleBundleLoading(false);

              this.isCheckChapChapPaymentStatusSucces = true;
              this.isCheckChapChapPaymentStatusFailed = false;
              this.startCommitionMobilePaymentResp = response;
              this.chapChapIntervalSubscription.unsubscribe();
              return null;
            }
          },
          error: () => {
            this.isCheckChapChapPaymentStatusFailed = true;
            this.isCheckChapChapPaymentStatusSucces = false;
          },
        });
    });

    setTimeout(() => {
      this.chapChapIntervalSubscription.unsubscribe();
      if (this.isFileGenerationFailed || this.isContractGenerated) {
        this.basicLoaderService.handleBundleLoading(false);
      }
      if (!this.isCheckChapChapPaymentStatusSucces) {
        this.isCheckChapChapPaymentStatusTimeout = true;
      }
    }, this.thirteenSecondsToMillisecond);
  }

  isTimeRemaining() {
    return this.isOrange
      ? this.isStartOrangePayment
      : !this.isCheckPaymentStatusSucess || !this.isPaymentFailed;
  }

  onGenerationSuccess() {
    if (this.permissionManagerService.getRole() === Role.CHAP_CHAP) {
      this.router.navigate([PATH_CHAP_CHAP.contracts]);
    } else {
      this.router.navigate([PATH_PLOLICIES.managePolicies]);
    }
    this.goBack();
  }
}
