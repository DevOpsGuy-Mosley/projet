import { Component, Inject, OnDestroy, OnInit } from "@angular/core";
import { Errors } from "../../models/commonDS";
import {
  SycapaycontentDTO,
  GetSycapaycontentResp,
  SycapayDetails,
  GetSycapaycontent,
  PaymentValueFrmForms,
} from "../../models/subscriptionDS";
import { QuoteBuyServiceService } from "../../services/quote-buy-service.service";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from "@angular/material/dialog";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { SycapayPaymentsService } from "&app/@core/services/sycapay-payments.service";

import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { Subject, Subscription, interval } from "rxjs";
import { MobileTypePayment } from "../../models";
import { StartMobilePaymentDto } from "&app/@shares/models/sycapay";
import { PaymentWavePageComponent } from "../payment-wave-page/payment-wave-page.component";
import { Router } from "@angular/router";
import { DomSanitizer, SafeResourceUrl } from "@angular/platform-browser";

@Component({
  selector: "app-dlg-common-payment",
  templateUrl: "./dlg-common-payment.component.html",
  styleUrls: ["./dlg-common-payment.component.scss"],
})
export class DlgCommonPaymentComponent implements OnInit, OnDestroy {
  private unsubscribe: Subject<unknown> = new Subject<unknown>();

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

  isPaymentSelected = false;
  isMoovMonney = false;
  isOrange = false;
  isMoov = false;
  isMtn = false;
  isWave = false;
  isIncorrectNumber = false;
  paymentErrorMessage = "";
  isStartMobilePaymentSucess = false;
  waveScannerUrl = "";
  private intervalSubscription: Subscription;
  private counter = 0;
  private readonly MAX_COUNT = 10;
  constructor(
    private quoteBuyService: QuoteBuyServiceService,
    private sycapayPaymentsService: SycapayPaymentsService,
    private fb: FormBuilder,
    private dialog: MatDialog,
    public dialogRef: MatDialogRef<DlgCommonPaymentComponent>,
    private loaderSrvice: BasicLoaderService,
    private router: Router,
    private sanitizer: DomSanitizer,
    @Inject(MAT_DIALOG_DATA)
    public data: GetSycapaycontent,
  ) {
    this.handleForms();
  }

  ngOnInit() {
    this.sycapayPaymentValueFrmForms =
      this.quoteBuyService.sycapayPaymentValueFrmForms;
    this.handleInitialeForm();
  }

  handleInitialeForm() {
    console.log("data", this.data);

    this.paymentMethodType = this.sycapayPaymentValueFrmForms.paymentMethodType;
    this.sycapayDetealis = this.data?.details;

    console.log(" this.sycapayHtmlDetealis", this.sycapayDetealis);
    console.log("paymentMethodType", this.paymentMethodType);
    console.log(
      "sycapayPaymentValueFrmForms",
      this.sycapayPaymentValueFrmForms,
    );

    this.sycapaymentForms.patchValue({
      telephone: this.sycapayPaymentValueFrmForms.telephone,
      amount: this.sycapayPaymentValueFrmForms.totamt,
      montant: this.sycapayPaymentValueFrmForms.totamt,
      productname: this.sycapayPaymentValueFrmForms.productname ?? "",
      operatorfee: Number(this.sycapayPaymentValueFrmForms.operatorfee) ?? 0,
    });
  }

  paymentMethodeSelected(value: string) {
    const { telephone } = this.sycapaymentForms.value;
    const firstTwoTelephone = telephone.substring(0, 2);
    this.mobilePaymentMethodeSelected = value;
    // Reset flags
    this.resetPaymentFlags();

    // Set payment method specific flags
    switch (value) {
      case MobileTypePayment.Moov:
        this.isMoov = true;
        this.isIncorrectNumber = firstTwoTelephone !== "01";
        break;
      case MobileTypePayment.ORANGE:
        this.isOrange = true;
        this.isIncorrectNumber = firstTwoTelephone !== "07";
        break;
      case MobileTypePayment.MTN:
        this.isMtn = true;
        this.isIncorrectNumber = firstTwoTelephone !== "05";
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
    const { telephone, amount } = this.sycapaymentForms.value;

    const newData: StartMobilePaymentDto = {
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
      newData.operateurs = "WaveSN";
      newData.pays = "CI";
    } else if (this.mobilePaymentMethodeSelected === MobileTypePayment.ORANGE) {
      newData.otp = this.sycapayDetealis?.ussdOrange;
    }

    console.log("newData", newData);

    this.quoteBuyService.startMobilePayment(newData).subscribe((data) => {
      this.isStartMobilePaymentSucess = true;
      if (this.mobilePaymentMethodeSelected === MobileTypePayment.WAVE) {
        this.waveScannerUrl = data.url;
      }
      console.log("data", data);
      const referenceData = { paymentRef: data.reference };
      this.getCheckPaymentStatus(referenceData);
    });
  }

  getWaveScannerSafeUrl(): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(this.waveScannerUrl);
  }

  getCheckPaymentStatus(checkPaymentStatusData: { paymentRef: string }) {
    // this.intervalSubscription = interval(3000).subscribe(() => {
    // Call your function here
    this.sycapayPaymentsService
      .getCheckPaymentStatus(checkPaymentStatusData)
      .subscribe((response) => {
        console.log("check payment status  response", response);
      });

    // this.counter++;

    // Check if the counter has reached the maximum count
    // if (this.counter >= this.MAX_COUNT) {
    //   // If so, unsubscribe from the interval
    //   this.intervalSubscription.unsubscribe();
    // }
    // });
  }

  onCancel() {
    this.dialogRef.close();
  }

  handleForms() {
    this.sycapaymentForms = this.fb.group({
      telephone: ["", [Validators.required, Validators.pattern("[0-9]\\d{9}")]],
      typepaie: [""],
      amount: [""],
      productname: [""],
      montant: [""],
      operatorfee: [0],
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
