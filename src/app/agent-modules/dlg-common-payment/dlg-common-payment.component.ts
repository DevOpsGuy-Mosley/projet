import { AfterViewInit, Component, Inject, OnInit } from "@angular/core";
import { Errors } from "../models/commonDS";
import {
  SycapaycontentDTO,
  GetSycapaycontentResp,
  SycapayHtmlDetealis,
} from "../models/subscriptionDS";
import { QuoteBuyServiceService } from "../services/quote-buy-service.service";
import { MAT_DIALOG_DATA } from "@angular/material/dialog";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";

@Component({
  selector: "app-dlg-common-payment",
  templateUrl: "./dlg-common-payment.component.html",
  styleUrls: ["./dlg-common-payment.component.scss"],
})
export class DlgCommonPaymentComponent implements OnInit, AfterViewInit {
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
  constructor(
    private quoteservice: QuoteBuyServiceService,
    private fb: FormBuilder,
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

  ngAfterViewInit() {
    //   const f = document.createElement("form");
    //   f.setAttribute("method", "post");
    //   f.setAttribute("action", this.sycapayHtmlDetealis.url);
    //   console.log("  this.sycapayHtmlDetealis.url", this.sycapayHtmlDetealis.url);
    //   if (this.paymentMethodType === 0) {
    //     //MobileSycaPay
    //     const montant = document.createElement("input");
    //     montant.type = "hidden";
    //     montant.name = "montant";
    //     montant.value = this.sycapayHtmlDetealis.amount;
    //     f.appendChild(montant);
    //     const urlok = document.createElement("input");
    //     urlok.type = "hidden";
    //     urlok.name = "urlok";
    //     // urlok.value = environment.serverUrl + this.sycapayHtmlDetealis.sucessurl;
    //     f.appendChild(urlok);
    //     const urlechec = document.createElement("input");
    //     urlechec.type = "hidden";
    //     urlechec.name = "urlechec";
    //     // urlechec.value =
    //     // environment.serverUrl + this.sycapayHtmlDetealis.failureurl;
    //     f.appendChild(urlechec);
    //     const numcommande = document.createElement("input");
    //     numcommande.type = "hidden";
    //     numcommande.name = "numcommande";
    //     numcommande.value = this.sycapayHtmlDetealis.numcommande;
    //     f.appendChild(numcommande);
    //     const name = document.createElement("input");
    //     name.type = "hidden";
    //     name.name = "name";
    //     name.value = this.sycapayHtmlDetealis.firstname;
    //     f.appendChild(name);
    //     const pname = document.createElement("input");
    //     pname.type = "hidden";
    //     pname.name = "pname";
    //     pname.value = this.sycapayHtmlDetealis?.lastname;
    //     f.appendChild(pname);
    //   } else if (this.getSycapaycontentReq?.paymentMethodType == 1) {
    //     //YUP
    //     const montant = document.createElement("input");
    //     montant.type = "hidden";
    //     montant.name = "amount";
    //     montant.value = this.sycapayHtmlDetealis?.amount;
    //     f.appendChild(montant);
    //     const urlok = document.createElement("input");
    //     urlok.type = "hidden";
    //     urlok.name = "urls";
    //     urlok.value = environment.serverUrl + this.sycapayHtmlDetealis?.sucessurl;
    //     f.appendChild(urlok);
    //     const urlechec = document.createElement("input");
    //     urlechec.type = "hidden";
    //     urlechec.name = "urlc";
    //     urlechec.value =
    //       environment.serverUrl + this.sycapayHtmlDetealis?.failureurl;
    //     f.appendChild(urlechec);
    //     const numcommande = document.createElement("input");
    //     numcommande.type = "hidden";
    //     numcommande.name = "commande";
    //     numcommande.value = this.sycapayHtmlDetealis?.numcommande;
    //     f.appendChild(numcommande);
    //     const name = document.createElement("input");
    //     name.type = "hidden";
    //     name.name = "name";
    //     name.value =
    //       this.sycapayHtmlDetealis?.firstname +
    //       " " +
    //       this.sycapayHtmlDetealis?.lastname;
    //     f.appendChild(name);
    //   } //visa and master
    //   else if (this.paymentMethodType === 2) {
    //     const montant = document.createElement("input");
    //     montant.type = "hidden";
    //     montant.name = "amount";
    //     montant.value = this.sycapayHtmlDetealis.amount;
    //     f.appendChild(montant);
    //     const urlok = document.createElement("input");
    //     urlok.type = "hidden";
    //     urlok.name = "urls";
    //     urlok.value = environment.serverUrl + this.sycapayHtmlDetealis.sucessurl;
    //     f.appendChild(urlok);
    //     const urlechec = document.createElement("input");
    //     urlechec.type = "hidden";
    //     urlechec.name = "urlc";
    //     urlechec.value =
    //       environment.serverUrl + this.sycapayHtmlDetealis.failureurl;
    //     f.appendChild(urlechec);
    //     const numcommande = document.createElement("input");
    //     numcommande.type = "hidden";
    //     numcommande.name = "commande";
    //     numcommande.value = this.sycapayHtmlDetealis.numcommande;
    //     f.appendChild(numcommande);
    //     const name = document.createElement("input");
    //     name.type = "hidden";
    //     name.name = "name";
    //     name.value = this.sycapayHtmlDetealis.firstname;
    //     f.appendChild(name);
    //     const pname = document.createElement("input");
    //     pname.type = "hidden";
    //     pname.name = "pname";
    //     pname.value = this.sycapayHtmlDetealis.lastname;
    //     f.appendChild(pname);
    //     const emailpayeur = document.createElement("input");
    //     emailpayeur.type = "hidden";
    //     emailpayeur.name = "emailpayeur";
    //     emailpayeur.value = this.sycapayHtmlDetealis.email;
    //     f.appendChild(emailpayeur);
    //     const typpaie = document.createElement("input");
    //     typpaie.type = "hidden";
    //     typpaie.name = "typpaie";
    //     typpaie.value = "payement";
    //     f.appendChild(typpaie);
    //   }
    //   const token = document.createElement("input");
    //   token.id = "paymentToken";
    //   token.type = "hidden";
    //   token.name = "token";
    //   token.value = this.sycapayHtmlDetealis.token;
    //   f.appendChild(token);
    //   const currency = document.createElement("input");
    //   currency.type = "hidden";
    //   currency.name = "currency";
    //   currency.value = "XOF";
    //   f.appendChild(currency);
    //   const marchandid = document.createElement("input");
    //   marchandid.type = "hidden";
    //   marchandid.name = "marchandid";
    //   marchandid.value = this.sycapayHtmlDetealis.marchandid;
    //   f.appendChild(marchandid);
    //   const telephone = document.createElement("input");
    //   telephone.type = "hidden";
    //   telephone.name = "telephone";
    //   telephone.value = this.sycapayHtmlDetealis.telephonno;
    //   f.appendChild(telephone);
    //   document.body.appendChild(f); //Add the form to the body
    //   console.log("nodeValue", f.nodeValue);
    //   console.log("form", f);
    //   // f.submit();
  }

  onSubmited() {
    console.log("forms values", this.sycapaymentForms.value);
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
}
