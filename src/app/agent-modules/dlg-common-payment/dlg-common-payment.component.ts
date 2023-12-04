import { AfterViewInit, Component, OnInit } from "@angular/core";
import { environment } from "src/environments/environment";
import { Errors } from "../models/commonDS";
import {
  GetSycapaycontentReq,
  GetSycapaycontentResp,
  SycapayHtmlDetealis,
} from "../models/subscriptionDS";
import { QuoteBuyServiceService } from "../services/quote-buy-service.service";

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
  getSycapaycontentReq: GetSycapaycontentReq = {
    customerEmail: "",
    productCode: "",
    serializeContents: "",
    amount: 0,
    mobileNo: "",
    subscriptionProductType: 0,
    paymentMethodType: 0,
  };
  Url = "";
  SucessUrl = "";
  FailuerUrl = "";
  download = false;
  constructor(private quoteservice: QuoteBuyServiceService) {}

  ngOnInit() {
    this.getSycapaycontentResp = this.quoteservice.getSycapaycontentRespValue();
    this.sycapayHtmlDetealis = this.getSycapaycontentResp.htmlDetealis;
    this.getSycapaycontentReq = this.quoteservice.getSycapaycontentReqValue();
  }

  ngAfterViewInit() {
    // console.log(' this.sycapayHtmlDetealis in ngAfterViewInit', this.sycapayHtmlDetealis)
    // console.log(' getSycapaycontentReq in ngAfterViewInit', this.getSycapaycontentReq)
    const url = document.location.href;
    // action URL
    const f = document.createElement("form");
    f.setAttribute("method", "post");
    f.setAttribute("action", this.sycapayHtmlDetealis.url);

    //create hidden input elements

    if (this.getSycapaycontentReq.paymentMethodType === 0) {
      //MobileSycaPay
      const montant = document.createElement("input");
      montant.type = "hidden";
      montant.name = "montant";
      montant.value = this.sycapayHtmlDetealis.amount;
      f.appendChild(montant);

      const urlok = document.createElement("input");
      urlok.type = "hidden";
      urlok.name = "urlok";
      urlok.value = environment.serverUrl + this.sycapayHtmlDetealis.sucessurl;
      //urlok.value = "https://localhost:44330/" + this.sycapayHtmlDetealis.sucessurl;
      f.appendChild(urlok);

      const urlechec = document.createElement("input");
      urlechec.type = "hidden";
      urlechec.name = "urlechec";
      urlechec.value =
        environment.serverUrl + this.sycapayHtmlDetealis.failureurl;
      // urlechec.value = "https://localhost:44330/" + this.sycapayHtmlDetealis.failureurl;
      f.appendChild(urlechec);

      const numcommande = document.createElement("input");
      numcommande.type = "hidden";
      numcommande.name = "numcommande";
      numcommande.value = this.sycapayHtmlDetealis.numcommande;
      f.appendChild(numcommande);

      const name = document.createElement("input");
      name.type = "hidden";
      name.name = "name";
      name.value = this.sycapayHtmlDetealis.firstname;
      f.appendChild(name);

      const pname = document.createElement("input");
      pname.type = "hidden";
      pname.name = "pname";
      pname.value = this.sycapayHtmlDetealis.lastname;
      f.appendChild(pname);
    } else if (this.getSycapaycontentReq.paymentMethodType == 1) {
      //YUP
      const montant = document.createElement("input");
      montant.type = "hidden";
      montant.name = "amount";
      montant.value = this.sycapayHtmlDetealis.amount;
      f.appendChild(montant);

      const urlok = document.createElement("input");
      urlok.type = "hidden";
      urlok.name = "urls";
      urlok.value = environment.serverUrl + this.sycapayHtmlDetealis.sucessurl;
      f.appendChild(urlok);

      const urlechec = document.createElement("input");
      urlechec.type = "hidden";
      urlechec.name = "urlc";
      urlechec.value =
        environment.serverUrl + this.sycapayHtmlDetealis.failureurl;
      f.appendChild(urlechec);

      const numcommande = document.createElement("input");
      numcommande.type = "hidden";
      numcommande.name = "commande";
      numcommande.value = this.sycapayHtmlDetealis.numcommande;
      f.appendChild(numcommande);

      const name = document.createElement("input");
      name.type = "hidden";
      name.name = "name";
      name.value =
        this.sycapayHtmlDetealis.firstname +
        " " +
        this.sycapayHtmlDetealis.lastname;
      f.appendChild(name);
    } //visa and master
    else {
      const montant = document.createElement("input");
      montant.type = "hidden";
      montant.name = "amount";
      montant.value = this.sycapayHtmlDetealis.amount;
      f.appendChild(montant);

      const urlok = document.createElement("input");
      urlok.type = "hidden";
      urlok.name = "urls";
      urlok.value = environment.serverUrl + this.sycapayHtmlDetealis.sucessurl;
      f.appendChild(urlok);

      const urlechec = document.createElement("input");
      urlechec.type = "hidden";
      urlechec.name = "urlc";
      urlechec.value =
        environment.serverUrl + this.sycapayHtmlDetealis.failureurl;
      f.appendChild(urlechec);

      const numcommande = document.createElement("input");
      numcommande.type = "hidden";
      numcommande.name = "commande";
      numcommande.value = this.sycapayHtmlDetealis.numcommande;
      f.appendChild(numcommande);

      const name = document.createElement("input");
      name.type = "hidden";
      name.name = "name";
      name.value = this.sycapayHtmlDetealis.firstname;
      f.appendChild(name);

      const pname = document.createElement("input");
      pname.type = "hidden";
      pname.name = "pname";
      pname.value = this.sycapayHtmlDetealis.lastname;
      f.appendChild(pname);

      const emailpayeur = document.createElement("input");
      emailpayeur.type = "hidden";
      emailpayeur.name = "emailpayeur";
      emailpayeur.value = this.sycapayHtmlDetealis.email;
      f.appendChild(emailpayeur);

      const typpaie = document.createElement("input");
      typpaie.type = "hidden";
      typpaie.name = "typpaie";
      typpaie.value = "payement";
      f.appendChild(typpaie);
    }

    const token = document.createElement("input");
    token.id = "paymentToken";
    token.type = "hidden";
    token.name = "token";
    token.value = this.sycapayHtmlDetealis.token;
    f.appendChild(token);

    const currency = document.createElement("input");
    currency.type = "hidden";
    currency.name = "currency";
    currency.value = "XOF";
    f.appendChild(currency);

    const marchandid = document.createElement("input");
    marchandid.type = "hidden";
    marchandid.name = "marchandid";
    marchandid.value = this.sycapayHtmlDetealis.marchandid;
    f.appendChild(marchandid);

    const telephone = document.createElement("input");
    telephone.type = "hidden";
    telephone.name = "telephone";
    telephone.value = this.sycapayHtmlDetealis.telephonno;
    f.appendChild(telephone);
    document.body.appendChild(f); //Add the form to the body

    //console.log(f);
    f.submit();
  }
}
