import { Component, Inject, OnDestroy, OnInit } from "@angular/core";
import { Errors } from "../models/commonDS";
import {
  SycapaycontentDTO,
  GetSycapaycontentResp,
  SycapayDetails,
  GetSycapaycontent,
  PaymentValueFrmForms,
} from "../models/subscriptionDS";
import { QuoteBuyServiceService } from "../services/quote-buy-service.service";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { SycapayPaymentsService } from "&app/@core/services/sycapay-payments.service";
import {
  SycapayPaymentDTO,
  SycapayPaympent,
} from "&app/@shares/models/sycapay";
import { BasicLoaderService } from "&app/interceptor/basic-loader.service";
import { Subject, Subscription, switchMap, take, takeUntil } from "rxjs";
import { authSycapayHeaderValues } from "&app/@core/utils/auth-sycapay-header-values";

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
  isMoovMonney = false;
  sycapayPaymentValueFrmForms: PaymentValueFrmForms;
  mobilePaymentMethodeSelected: string;
  constructor(
    private quoteservice: QuoteBuyServiceService,
    private sycapayPaymentsService: SycapayPaymentsService,
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<DlgCommonPaymentComponent>,

    private loaderSrvice: BasicLoaderService,
    @Inject(MAT_DIALOG_DATA)
    public data: GetSycapaycontent,
  ) {
    this.handleForms();
  }

  ngOnInit() {
    this.sycapayPaymentValueFrmForms =
      this.quoteservice.sycapayPaymentValueFrmForms;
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
    console.log("pament methode selected", value);
    this.mobilePaymentMethodeSelected = value;
    if (value === "Moov_monney") {
      this.isMoovMonney = !this.isMoovMonney;
    }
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
    console.log("forms values", this.sycapaymentForms.value);
    const { amount, telephone } = this.sycapaymentForms.value;

    const authSycapayData = { montant: "100", currency: "XOF" };

    const autheSycapayHeader = {
      merchandid: this.sycapayDetealis.mechendid,
      apiKey: this.sycapayDetealis.apikey,
      requestDataFormat: "JSON",
      responseDataFomat: "JSON",
    };

    console.log(
      "JSON.stringify(authSycapayData)",
      JSON.stringify(authSycapayData),
    );

    this.sycapayPaymentsService
      .autheSycapay({
        data: authSycapayData,
        url: this.sycapayDetealis.url,
        autheSycapayHeader: autheSycapayHeader,
      })
      .subscribe((sycapayAuthData: any) => {
        console.log("sycapayAuthData", sycapayAuthData);
        // this.getStatus();
      });
    // .pipe(
    //   switchMap((sycapayAuthData: any) => {
    //     this.loaderSrvice.handleRequestLoading(true);
    //     console.log("sycapayAuthData", sycapayAuthData);

    //     const newData: SycapayPaymentDTO = {
    //       marchandid: this.sycapayDetealis.mechendid,
    //       token: "",
    //       telephone: telephone,
    //       name: this.sycapayPaymentValueFrmForms.firstname,
    //       pname: this.sycapayPaymentValueFrmForms.lastname,
    //       urlnotif: this.sycapayDetealis.notifurl,
    //       montant: amount,
    //       currency: "XOF",
    //       numcommande: this.sycapayDetealis.orderID ?? "",
    //     };
    //     if (this.mobilePaymentMethodeSelected === "Wave") {
    //       newData.operateurs = "WaveSN";
    //       newData.pays = this.sycapayDetealis.countryWave ?? "CI";
    //     } else if (this.mobilePaymentMethodeSelected === "Orange_monney") {
    //       newData.otp = this.sycapayDetealis.ussdOrange;
    //     }

    //     return this.sycapayPaymentsService.sycapayPayment(
    //       JSON.stringify(newData),
    //     );
    //   }),
    //   take(1),
    //   takeUntil(this.unsubscribe),
    // )
  }

  getStatus() {
    this.sycapayPaymentsService.getSycapayStatus("seesss").subscribe((data) => {
      console.log("data", data);
    });
  }

  onCancel() {
    this.dialogRef.close();
  }

  handleForms() {
    this.sycapaymentForms = this.fb.group({
      telephone: ["", Validators.required],
      typpaie: [""],
      amount: [""],
      productname: [""],
      montant: [""],
      operatorfee: [0],
    });
  }

  ngOnDestroy() {
    this.unsubscribe.next(null);
    this.unsubscribe.complete();
  }
}
