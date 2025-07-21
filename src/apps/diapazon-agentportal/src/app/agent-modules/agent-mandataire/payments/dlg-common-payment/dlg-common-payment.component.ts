import { Component, Inject, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";

import { Subject, Subscription, interval } from "rxjs";

import {
  CheckPaymentStatusRes,
  CommissionInfos,
  GetContratResponseData,
  ResultCommissionPaymentValue,
  StartMobilePaymentDto,
  StartPaymentResp,
} from "&app/@shares/models/sycapay";
import { DomSanitizer, SafeResourceUrl } from "@angular/platform-browser";
import { Errors } from "../../../models/commonDS";
import {
  SycapayDetails,
  GetSycapaycontentResp,
  SycapaycontentDTO,
  PaymentValueFrmForms,
} from "../../../models/subscriptionDS";
import { QuoteBuyServiceService } from "../../../services/quote-buy-service.service";
import { Router } from "@angular/router";
import { PATH_PLOLICIES, PATH_QUOTES } from "&app/@core/utils";
import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { PaymentMethodeResponse } from "&app/@shares/models/payment.module";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { env } from "&env/.env";
import { environment } from "&env/environment";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { CONTACT_ALLIANZ } from "&app/@shares/constants";
import { ProductName } from "&app/agent-modules/models";

@Component({
  selector: "app-dlg-common-payment",
  templateUrl: "./dlg-common-payment.component.html",
  styleUrls: ["./dlg-common-payment.component.scss"],
})
export class DlgCommonPaymentComponent implements OnInit, OnDestroy {
  private readonly unsubscribe: Subject<unknown> = new Subject<unknown>();
  emailAllianz = "saci-relationclient@sanlamallianz.com";
  contactAllianz = CONTACT_ALLIANZ;

  defaultAmount = env.othersProductsAmountDev ?? "";
  errors: Errors = {
    errorrCode: "",
    actualError: "",
    errorrTitle: "",
    errorrMessage: "",
  };
  sycapayDetealis: SycapayDetails;
  getSycapaycontentResp: GetSycapaycontentResp;
  getSycapaycontentReq: SycapaycontentDTO;

  Url = "";
  SucessUrl = "";
  FailuerUrl = "";
  download = false;
  paymentMethodType = 0;
  sycapaymentForms: FormGroup;
  productName: string;
  isMobilPayment = false;
  isMastercardSelected = false;
  isVisaSelected = false;
  operateurs: string;
  subscription: Subscription;
  sycapayPaymentValueFrmForms: PaymentValueFrmForms;
  mobilePaymentMethodeSelected: string;
  isAcceptOrangePayment = false;
  isMoovMonney = false;
  isOrange = false;
  isOrangePaymentformSubmited = false;
  isMtnPaymentformSubmited = false;
  isMoov = false;
  isMtn = false;
  isWave = false;
  isIncorrectNumber = false;
  paymentErrorMessage = "";
  isStartMobilePaymentSucess = false;
  waveScannerUrl = "";
  private intervalSubscription: Subscription;
  private counter = 0;
  firstTwoTelephone = "";
  isPaymentFailed = false;
  ispaymentSucessfull = false;
  isFileGenerationInProgress = false;
  isFileGenerationSuccesfull = false;
  isFileGenerationFailed = false;
  paymentInProgress = false;
  isOrangeStartPayment = false;
  invalidOTP = false;
  contractNumber: number;
  totalMont: number;
  montant: number;
  membershipFeeMont: number;
  contratNumberLife = {
    customerID: 0,
    quoteId: 0,
    paymentRef: "",
    subscriptionProductType: 0,
    numeroCotation: "",
    paymentID: "",
    orderID: "",
  };
  newData: StartMobilePaymentDto;
  paymentmethodeData: PaymentMethodeResponse;
  isMethodeSelected: boolean;
  isValidPhoneNumber: boolean;
  isStartMobileSubmited = false;

  estimatedTime: number;
  endTime: number;
  minutesRemaining: number;
  secondsRemaining: number;
  timeoutIdPaymentDeadlines: NodeJS.Timeout;
  resultCommissionPaymentValue: ResultCommissionPaymentValue;
  apiResponseData: GetContratResponseData;
  commissionInfos: CommissionInfos;

  constructor(
    private readonly quoteBuyService: QuoteBuyServiceService,
    private readonly basicLoaderService: BasicLoaderService,
    private readonly fb: FormBuilder,
    private readonly router: Router,
    public dialogRef: MatDialogRef<DlgCommonPaymentComponent>,
    private readonly sanitizer: DomSanitizer,
    @Inject(MAT_DIALOG_DATA)
    public getSycapaycontent: { data: any },
    public formateNumbeService: FormateNumbeService,
  ) {
    this.handleForms();
  }

  ngOnInit() {
    const { data } = this.getSycapaycontent;
    this.sycapayDetealis = data?.data?.details;
    this.sycapayPaymentValueFrmForms = data?.sycapayPaymentValueFrmForms;

    if (this.sycapayPaymentValueFrmForms) {
      const { totamt, membershipFee, montant, numeroCotation } =
        this.sycapayPaymentValueFrmForms;

      this.totalMont = Number(totamt);
      this.membershipFeeMont = Number(membershipFee);
      this.montant = montant;
      this.contratNumberLife.numeroCotation = numeroCotation;
      const productName = this.sycapayPaymentValueFrmForms.productname;
      this.handleInitialeForm();
      if (productName === ProductName.MOLO_MOLO) {
        const paymentData = this.sycapayPaymentValueFrmForms.paymentData;

        this.getpaymentmethodeData(paymentData);
        this.onSubmited();
      }
    }
  }

  handleInitialeForm() {
    this.paymentMethodType = this.sycapayPaymentValueFrmForms.paymentMethodType;
    const membershipfee = Number(
      this.sycapayPaymentValueFrmForms.membershipFee,
    );
    this.sycapaymentForms.patchValue({
      telephone: this.sycapayPaymentValueFrmForms.telephone,
      amount: this.getCurrentPaymentAmount(),
      montant: this.sycapayPaymentValueFrmForms.montant,
      productname: this.sycapayPaymentValueFrmForms.productname ?? "",
      membershipfee: membershipfee ?? 0,
    });
  }

  getCurrentPaymentAmount() {
    return environment?.devPaymentAmount !== ""
      ? environment?.devPaymentAmount
      : this.sycapayPaymentValueFrmForms.totamt;
  }

  getpaymentmethodeData(data: PaymentMethodeResponse) {
    this.paymentmethodeData = data;
    this.isMethodeSelected = true;
    this.isWave = this.paymentmethodeData.isWave;
    this.isValidPhoneNumber = this.paymentmethodeData.isValidPhoneNumber;
    const { isOrange, isWave, isMoov, isMtn } = this.paymentmethodeData;
    this.isOrange = isOrange;
    this.isWave = isWave;
    this.isMoov = isMoov;
    this.isMtn = isMtn;
  }

  get telephoneErrors() {
    const field = this.sycapaymentForms.get("telephone");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      } else if (field?.errors?.["pattern"]) {
        return "phone_number_warning";
      }
    } else if (field?.errors && (!field.touched || !field.dirty)) {
      return "phone_number_warning";
    }
    return undefined;
  }

  mastercardSelected(event: boolean) {
    this.isMastercardSelected = event;
    this.isVisaSelected = false;
  }

  visaSelected(event: boolean) {
    this.isVisaSelected = event;
    this.isMastercardSelected = false;
  }

  onSubmited() {
    if (this.isOrange) {
      this.isOrangePaymentformSubmited = true;
    } else {
      this.paymentInProgress = true;
      this.handleStartMobilePayment();
    }
  }

  handleStartMobilePayment() {
    this.handleStartPaymentData();
    this.isStartMobileSubmited = true;
    this.basicLoaderService.handleBundleLoading(true);
    this.quoteBuyService.startMobilePayment(this.newData).subscribe({
      next: (data: StartPaymentResp) => {
        this.isStartMobilePaymentSucess = true;
        this.isStartMobileSubmited = false;
        this.paymentInProgress = true;
        this.isOrangePaymentformSubmited = false;

        const referenceData = {
          paymentRef: data.referenceid ?? data.transactionID,
        };

        this.basicLoaderService.handleBundleLoading(false);

        if (this.isOrange) {
          if (data.message === "CODE OTP INCORRECT") {
            this.invalidOTP = true;
            this.isOrangeStartPayment = false;
          } else {
            this.invalidOTP = false;
            this.getCheckPaymentStatus(referenceData);
          }
        } else {
          if (this.isWave) {
            this.waveScannerUrl = data.url;
          }

          this.paymentDeadlines();

          this.getCheckPaymentStatus(referenceData);
        }
      },
      error: () => {
        this.basicLoaderService.handleBundleLoading(false);
        this.isPaymentFailed = true;
        this.isStartMobileSubmited = false;
        this.paymentInProgress = false;
      },
    });
  }

  paymentDeadlines() {
    this.handleInitialeTime();
    this.timeoutIdPaymentDeadlines = setInterval(() => {
      this.endTime = this.endTime - this.estimatedTime++;
      const totalSeconds = Math.floor(this.endTime / 1000);
      this.minutesRemaining = Math.floor(totalSeconds / 60);
      this.secondsRemaining = totalSeconds % 60;
    }, 1000);
  }

  handleInitialeTime() {
    this.estimatedTime = 1000;
    this.endTime = 84000;
    this.minutesRemaining = 0;
    this.secondsRemaining = 0;
  }

  onStartOrangePayment(data: { otp: string }) {
    this.sycapaymentForms.patchValue({
      otp: data.otp,
    });
    this.isOrangeStartPayment = true;
    this.handleStartMobilePayment();
  }

  handleStartPaymentData() {
    const { telephone, amount, otp } = this.sycapaymentForms.value;
    this.newData = {
      telephone: telephone,
      name: this.sycapayPaymentValueFrmForms?.firstname,
      pname: this.sycapayPaymentValueFrmForms?.lastname,
      montant: amount,
      currency: "XOF",
      numcommande: this.sycapayDetealis?.orderID ?? "",
      productType: this.sycapayPaymentValueFrmForms?.productType,
      paymentMethodType: this.sycapayPaymentValueFrmForms?.paymentMethodType,
    };

    if (this.isWave) {
      this.newData.operateurs = "WaveSN";
      this.newData.pays = "CI";
    } else if (this.isOrange) {
      this.newData.otp = Number(otp);
    }
  }

  getCheckPaymentStatus(checkPaymentStatusData: { paymentRef: string }) {
    this.intervalSubscription = interval(5000).subscribe(() => {
      this.quoteBuyService
        .getCheckPaymentStatus(checkPaymentStatusData)
        .subscribe({
          next: (response: CheckPaymentStatusRes) => {
            this.isOrangeStartPayment = false;
            if (response.code === 0) {
              this.ispaymentSucessfull = true;
              clearTimeout(this.timeoutIdPaymentDeadlines);
              this.intervalSubscription.unsubscribe();
              this.isPaymentFailed = false;
              this.contratNumberLife.paymentRef =
                response.referenceid ?? response.transactionID;
              this.contratNumberLife.paymentID =
                response.transactionid ?? response.paiementID;
              this.contratNumberLife.orderID = response.orderId;
              this.getContratNumberLife();
              return null;
            }
          },
          error: () => {
            this.isPaymentFailed = true;
            this.isOrangeStartPayment = false;
            this.intervalSubscription.unsubscribe();
            clearTimeout(this.timeoutIdPaymentDeadlines);
          },
        });

      this.counter++;
    });

    setTimeout(() => {
      this.intervalSubscription.unsubscribe();
      if (!this.ispaymentSucessfull) {
        this.isPaymentFailed = true;
        this.paymentInProgress = false;
        clearTimeout(this.timeoutIdPaymentDeadlines);
      }
    }, 80000);
  }

  getContratNumberLife() {
    this.contratNumberLife.customerID =
      this.sycapayPaymentValueFrmForms.customerID;

    this.contratNumberLife.subscriptionProductType =
      this.sycapayPaymentValueFrmForms.productType;

    this.contratNumberLife.quoteId = Number(
      this.sycapayPaymentValueFrmForms.quoteId,
    );

    setTimeout(() => {
      this.isFileGenerationInProgress = true;
      this.quoteBuyService
        .getContratNumberLife(this.contratNumberLife)
        .subscribe({
          next: (resp) => {
            const { apiResponse, resultCommissionPayment } = resp;
            this.apiResponseData = apiResponse?.data;
            this.resultCommissionPaymentValue = resultCommissionPayment?.value;
            this.commissionInfos = this.apiResponseData?.moCommission;

            if (resp.apiResponse.status === "Success") {
              this.paymentInProgress = false;
              this.isFileGenerationSuccesfull = true;
              this.isFileGenerationInProgress = false;
              this.contractNumber = Number(
                this.apiResponseData?.contractNumber,
              );
            } else if (resp.apiResponse.status === "Error") {
              this.isFileGenerationInProgress = false;
              this.ispaymentSucessfull = true;
              this.isFileGenerationSuccesfull = false;
              this.isFileGenerationFailed = true;
              this.paymentInProgress = false;
            }
          },
          error: () => {
            this.isFileGenerationInProgress = false;
            this.isFileGenerationSuccesfull = false;
            this.isFileGenerationFailed = true;
            this.paymentInProgress = false;
          },
        });
    }, 2000);
  }

  onAcceptOrangePayment() {
    this.isAcceptOrangePayment = true;
  }

  goBackToPayment() {
    this.isStartMobilePaymentSucess = false;
    this.isOrangePaymentformSubmited = false;
    this.isMoov = false;
    this.isMtn = false;
    this.isPaymentFailed = false;
    this.isWave = false;
    this.isStartMobilePaymentSucess = false;
    this.isAcceptOrangePayment = false;
    this.isOrange = false;
    this.isOrangePaymentformSubmited = false;
    this.isFileGenerationFailed = false;
    this.ispaymentSucessfull = false;
    this.paymentInProgress = false;
    delete this.newData.otp;
    delete this.newData.operateurs;
    delete this.newData.pays;
    this.handleInitialeTime();
    this.intervalSubscription.unsubscribe();
  }

  onPaymentReload() {
    this.goBackToPayment();
    this.handleStartMobilePayment();
  }

  getWaveScannerSafeUrl(): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(this.waveScannerUrl);
  }

  onCancel() {
    this.ispaymentSucessfull = false;
    this.isFileGenerationInProgress = false;
    this.paymentInProgress = false;
  }

  onGoBackToPaymentsouscriptionForms() {
    this.dialogRef.close();
  }

  onClose() {
    this.dialogRef.close();
    this.ispaymentSucessfull = false;
    this.isFileGenerationInProgress = false;
    this.paymentInProgress = false;
    this.router.navigate([PATH_QUOTES.manageQuotes]);
  }

  onGenerationSuccess() {
    this.dialogRef.close();
    this.router.navigate([PATH_PLOLICIES.managePolicies]);
  }

  handleForms() {
    this.sycapaymentForms = this.fb.group({
      telephone: ["", [Validators.required, Validators.pattern("[0-9]\\d{9}")]],
      typepaie: [""],
      amount: [""],
      productname: [""],
      montant: [""],
      membershipfee: [],
      otp: [""],
    });
  }

  ngOnDestroy() {
    this.unsubscribe.next(null);
    this.unsubscribe.complete();
    if (this.intervalSubscription) {
      this.intervalSubscription.unsubscribe();
    }
  }
}
