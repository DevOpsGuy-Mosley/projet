import { Component, Inject, OnDestroy, OnInit } from "@angular/core";
import { Errors } from "../models/commonDS";
import {
  SycapaycontentDTO,
  GetSycapaycontentResp,
  SycapayHtmlDetealis,
} from "../models/subscriptionDS";
import { QuoteBuyServiceService } from "../services/quote-buy-service.service";
import { MAT_DIALOG_DATA } from "@angular/material/dialog";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { SycapayPaymentsService } from "&app/@core/services/sycapay-payments.service";
import {
  SycapayPaymentDTO,
  SycapayPaympent,
} from "&app/@shares/models/sycapay";
import { BasicLoaderService } from "&app/interceptor/basic-loader.service";
import { Subject, Subscription, switchMap, take, takeUntil } from "rxjs";

@Component({
  selector: "app-dlg-common-payment",
  templateUrl: "./dlg-common-payment.component.html",
  styleUrls: ["./dlg-common-payment.component.scss"],
})
export class DlgCommonPaymentComponent implements OnInit, OnDestroy {
  errors: Errors = {
    errorrCode: "",
    actualError: "",
    errorrTitle: "",
    errorrMessage: "",
  };
  sycapayHtmlDetealis: SycapayHtmlDetealis = {
    url: "",
    amount: "",
    token: "",
    sucessurl: "",
    failureurl: "",
    telephonno: "",
    lastname: "",
    firstname: "",
    numcommande: "",
    marchandid: "",
    email: "",
  };
  getSycapaycontentResp: GetSycapaycontentResp = {
    token: "",
    apiStatus: false,
    apiErrorDtls: this.errors,
    htmlDetealis: this.sycapayHtmlDetealis,
  };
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
  private unsubscribe: Subject<unknown> = new Subject<unknown>();
  subscription: Subscription;

  constructor(
    private quoteservice: QuoteBuyServiceService,
    private sycapayPaymentsService: SycapayPaymentsService,
    private fb: FormBuilder,
    private loaderSrvice: BasicLoaderService,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {
    this.handleForms();
  }

  ngOnInit() {
    this.productName = localStorage.getItem("productName") ?? "";
    console.log("data", this.data);
    // this.paymentMethodType = this.quoteservice.paymentMethodType;
    this.sycapayHtmlDetealis = this.data?.htmlDetealis;
    // this.getSycapaycontentReq = this.quoteservice.getSycapaycontentReqValue();
    console.log(" this.sycapayHtmlDetealis", this.sycapayHtmlDetealis);
    console.log("paymentMethodType", this.paymentMethodType);
  }

  handleInitialeForm() {
    this.sycapaymentForms.patchValue({
      telephone: this.sycapayHtmlDetealis.telephonno,
      token: this.sycapayHtmlDetealis.token,
      name: this.sycapayHtmlDetealis.firstname,
      pname: this.sycapayHtmlDetealis.lastname,
      amount: this.sycapayHtmlDetealis.amount,
      emailpayeur: this.sycapayHtmlDetealis.email,
      productName: this.productName,
      operatorfee: 0,
    });
  }

  paymentMethodeSelected(value: string) {
    console.log("pament methode selected", value);
  }

  mastercardSelected(event: boolean) {
    this.isMastercardSelected = event;
    this.isVisaSelected = !event;
  }

  visaSelected(event: boolean) {
    this.isVisaSelected = event;
    this.isMastercardSelected = !event;
  }

  onSubmited() {
    console.log("forms values", this.sycapaymentForms.value);
    const { amount, telephone, pname, name } = this.sycapaymentForms.value;

    const newData: SycapayPaymentDTO = {
      marchandid: this.sycapayHtmlDetealis?.marchandid,
      token: this.sycapayHtmlDetealis?.token,
      telephone: telephone,
      name: name,
      pname: pname,
      urlnotif: this.sycapayHtmlDetealis?.sucessurl,
      montant: amount,
      currency: "XOF",
      numcommande: this.sycapayHtmlDetealis?.numcommande,
      otp: "",
      pays: "CI",
      operateurs: this.operateurs,
    };

    const authSycapayData = { montant: amount, currency: "XOF" };

    const autheSycapayHeader = {
      merchandid: "XXXXXXXXX",
      apiKey: "XXXXXXXXXXX",
      requestDataFormat: "JSON",
      responseDataFomat: "JSON",
    };

    this.sycapayPaymentsService
      .autheSycapay(JSON.stringify(authSycapayData), autheSycapayHeader)
      .pipe(
        switchMap((sycapayAuthData: any) => {
          this.loaderSrvice.handleRequestLoading(true);
          console.log("sycapayAuthData", sycapayAuthData);
          return this.sycapayPaymentsService.sycapayPayment(
            JSON.stringify(newData),
          );
        }),
        take(1),
        takeUntil(this.unsubscribe),
      )
      .subscribe((sycapayPaymentData: SycapayPaympent) => {
        console.log("sycapayPaymentData", sycapayPaymentData);
        this.getStatus();
      });
  }

  getStatus() {
    this.sycapayPaymentsService.getSycapayStatus("seesss").subscribe((data) => {
      console.log("data", data);
    });
  }

  handleForms() {
    this.sycapaymentForms = this.fb.group({
      telephone: ["", Validators.required],
      marchandid: [""],
      currency: [""],
      token: [""],
      typpaie: [""],
      emailpayeur: [""],
      montant: [""],
      urlok: [""],
      urlechec: [""],
      numcommande: [""],
      name: [""],
      pname: [],
      productname: [""],
      amount: [""],
      urls: [""],
      urlc: [""],
      commande: [""],
      operatorfee: [0],
    });
  }

  ngOnDestroy() {
    // Unsubscribe from the service to avoid memory leaks
    this.subscription.unsubscribe();
  }
}
