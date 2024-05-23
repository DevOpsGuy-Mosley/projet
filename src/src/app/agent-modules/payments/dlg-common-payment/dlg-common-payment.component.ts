import { Component, Inject, OnDestroy, OnInit } from "@angular/core";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";

import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { Subject, Subscription, interval } from "rxjs";

import { StartMobilePaymentDto } from "&app/@shares/models/sycapay";
import { DomSanitizer, SafeResourceUrl } from "@angular/platform-browser";
import { CurrencyPipe } from "@angular/common";
import { MobileTypePayment } from "../../models";
import { Errors } from "../../models/commonDS";
import {
  SycapayDetails,
  GetSycapaycontentResp,
  SycapaycontentDTO,
  PaymentValueFrmForms,
  GetSycapaycontent,
} from "../../models/subscriptionDS";
import { QuoteBuyServiceService } from "../../services/quote-buy-service.service";
import { Router } from "@angular/router";
import { PATH_QUOTES } from "&app/@core/utils";
import { FormateNumbeService } from "&app/@core/services/formte-number.service";

@Component({
  selector: "app-dlg-common-payment",
  templateUrl: "./dlg-common-payment.component.html",
  styleUrls: ["./dlg-common-payment.component.scss"],
})
export class DlgCommonPaymentComponent implements OnInit, OnDestroy {
  private unsubscribe: Subject<unknown> = new Subject<unknown>();
  emailAllianz = "azci-crc@this.emailAllianz.com";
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
  isPaymentSelected = false;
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
  contractNumber: number;
  totalMont: number;
  montant: number;
  membershipFeeMont: number;
  contratNumberLife = {
    customerID: 0,
    quoteId: 0,
    paymentRef: "",
    subscriptionProductType: 0,
  };
  newData: StartMobilePaymentDto;

  constructor(
    private quoteBuyService: QuoteBuyServiceService,
    private fb: FormBuilder,
    private currencypipe: CurrencyPipe,
    private router: Router,
    public dialogRef: MatDialogRef<DlgCommonPaymentComponent>,
    private loaderSrvice: BasicLoaderService,
    private sanitizer: DomSanitizer,
    @Inject(MAT_DIALOG_DATA)
    public data: GetSycapaycontent,
    public formateNumbeService: FormateNumbeService,
  ) {
    this.handleForms();
  }

  ngOnInit() {
    this.sycapayPaymentValueFrmForms =
      this.quoteBuyService.sycapayPaymentValueFrmForms;
    const { totamt, membershipFee, montant } = this.sycapayPaymentValueFrmForms;
    this.handleInitialeForm();
    this.totalMont = Number(totamt);
    this.membershipFeeMont = Number(membershipFee);
    this.montant = montant;
  }

  handleInitialeForm() {
    this.paymentMethodType = this.sycapayPaymentValueFrmForms.paymentMethodType;
    this.sycapayDetealis = this.data?.details;

    this.sycapaymentForms.patchValue({
      telephone: this.sycapayPaymentValueFrmForms.telephone,
      amount: this.sycapayPaymentValueFrmForms.totamt,
      montant: this.sycapayPaymentValueFrmForms.montant,
      productname: this.sycapayPaymentValueFrmForms.productname ?? "",
      membershipfee:
        Number(this.sycapayPaymentValueFrmForms.membershipFee) ?? 0,
    });
  }

  // Encode the Stringvar encodedString = btoa(string);console.log(encodedString); // Outputs: "SGVsbG8gV29ybGQh"

  paymentMethodeSelected(value: string) {
    const { telephone } = this.sycapaymentForms.value;
    this.firstTwoTelephone = telephone.substring(0, 2);
    this.mobilePaymentMethodeSelected = value;
    // Reset flags
    this.resetPaymentFlags();

    // Set payment method specific flags
    switch (value) {
      case MobileTypePayment.Moov:
        this.isMoov = true;
        this.isIncorrectNumber = this.firstTwoTelephone !== "01";
        break;
      case MobileTypePayment.ORANGE:
        this.isOrange = true;
        this.isIncorrectNumber = this.firstTwoTelephone !== "07";
        break;
      case MobileTypePayment.MTN:
        this.isMtn = true;
        this.isIncorrectNumber = this.firstTwoTelephone !== "05";
        break;
      case MobileTypePayment.WAVE:
        this.isWave = true;
        break;
    }

    // Patch value for typepaie
    this.sycapaymentForms.patchValue({
      typepaie: value,
    });

    // Update isPaymentSelected
    this.isPaymentSelected =
      this.isMoov || this.isOrange || this.isWave || this.isMtn;
  }

  resetPaymentFlags() {
    this.isMoov = false;
    this.isOrange = false;
    this.isMtn = false;
    this.isWave = false;
    this.isIncorrectNumber = false;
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
    return;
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
    const {
      telephone,
      //  amount,
      otp,
    } = this.sycapaymentForms.value;

    if (
      this.mobilePaymentMethodeSelected === MobileTypePayment.ORANGE &&
      !this.isAcceptOrangePayment
    ) {
      this.onOrangePayment();
    } else {
      this.newData = {
        telephone: telephone,
        name: this.sycapayPaymentValueFrmForms?.firstname,
        pname: this.sycapayPaymentValueFrmForms?.lastname,
        montant: "5",
        currency: "XOF",
        numcommande: this.sycapayDetealis?.orderID ?? "",
        productType: this.sycapayPaymentValueFrmForms?.productType,
        paymentMethodType: this.sycapayPaymentValueFrmForms?.paymentMethodType,
      };

      if (this.mobilePaymentMethodeSelected === MobileTypePayment.WAVE) {
        this.newData.operateurs = "WaveSN";
        this.newData.pays = "CI";
      } else if (
        this.mobilePaymentMethodeSelected === MobileTypePayment.ORANGE
      ) {
        this.newData.otp = Number(otp);
      }
      this.paymentInProgress = true;
      this.quoteBuyService.startMobilePayment(this.newData).subscribe({
        next: (data: {
          url: string;
          transactionID: string;
          orderId: string;
        }) => {
          this.paymentInProgress = false;
          this.isStartMobilePaymentSucess = true;
          this.isOrangePaymentformSubmited = false;
          if (this.mobilePaymentMethodeSelected === MobileTypePayment.WAVE) {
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
  }

  getCheckPaymentStatus(checkPaymentStatusData: { paymentRef: string }) {
    this.intervalSubscription = interval(5000).subscribe(() => {
      this.quoteBuyService
        .getCheckPaymentStatus(checkPaymentStatusData)
        .subscribe({
          next: (response: { code: number }) => {
            if (response.code === 0) {
              this.ispaymentSucessfull = true;
              this.intervalSubscription.unsubscribe();
              this.isPaymentFailed = false;
              this.getContratNumberLife();
              return;
            }
          },
          error: () => {
            this.isPaymentFailed = true;
            this.intervalSubscription.unsubscribe();
          },
        });

      this.counter++;
    });

    setTimeout(() => {
      this.intervalSubscription.unsubscribe();
      if (!this.ispaymentSucessfull) {
        this.isPaymentFailed = true;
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
          next: (resp: { apiStatus: boolean; contractNumber: number }) => {
            if (resp.apiStatus) {
              this.isFileGenerationSuccesfull = true;
              this.isFileGenerationInProgress = false;
              this.contractNumber = resp.contractNumber;
            } else {
              this.isFileGenerationInProgress = false;
              this.isFileGenerationSuccesfull = false;
              this.isFileGenerationFailed = true;
            }
          },
          error: () => {
            this.isFileGenerationInProgress = false;
            this.isFileGenerationSuccesfull = false;
            this.isFileGenerationFailed = true;
          },
        });
    }, 2000);
  }

  private onOrangePayment() {
    this.isOrangePaymentformSubmited = true;
    this.sycapaymentForms
      ?.get("otp")
      ?.setValidators([Validators.required, Validators.pattern("[0-9]\\d{5}")]);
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

    delete this.newData.otp;
    delete this.newData.operateurs;
    delete this.newData.pays;
    this.intervalSubscription.unsubscribe();
  }

  getWaveScannerSafeUrl(): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(this.waveScannerUrl);
  }

  onCancel() {
    this.ispaymentSucessfull = false;
  }

  onGoBackToPaymentsouscriptionForms() {
    this.dialogRef.close();
  }

  onClose() {
    this.dialogRef.close();
    this.router.navigate([PATH_QUOTES.manageQuotes]);
  }

  onGenerationSuccess() {
    this.dialogRef.close();
    this.router.navigate(["/Policies"]);
  }

  handleForms() {
    this.sycapaymentForms = this.fb.group({
      telephone: ["", [Validators.required, Validators.pattern("[0-9]\\d{9}")]],
      typepaie: [""],
      amount: ["20000"],
      productname: [""],
      montant: ["5600000"],
      membershipfee: [2563330],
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
