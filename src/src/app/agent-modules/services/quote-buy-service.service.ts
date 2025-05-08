import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { Errors } from "../models/commonDS";
import { CustomerDS } from "../models/CustomerDS";
import { DocType } from "../models/InfoServiceDS";
import {
  BuyPolicyContractLife,
  GetPolicyContractnoApaReq,
  GetPolicyContractnoautoNonLifeReq,
  GetPolicyContractnoLifeReq,
  GetPolicyContractNoResp,
  GetPurchasePolicyDetailsReq,
  GetPurchasePolicyDetailsResp,
  GetSycapaycontentAoutoNonLifReq,
  SycapaycontentDTO,
  GetSycapaycontentResp,
  HealthResponse,
  SycapayDetails,
  PaymentValueFrmForms,
  SaveBeforePaymentResp,
} from "../models/subscriptionDS";
import { ApiService } from "&app/@core/services/api.service";
import { catchError, map, shareReplay, throwError } from "rxjs";
import {
  ChapChapContratNumberDto,
  CheckChapChapPaymentResp,
  CheckPaymentStatusRes,
  ContratNumberLifeDto,
  GetContratAndCommissionResponse,
  StartCommitionMobilePaymentDto,
  StartCommitionMobilePaymentResp,
  StartMobilePaymentDto,
  StartMobilePaymentResp,
} from "&app/@shares/models/sycapay";

@Injectable({
  providedIn: "root",
})
export class QuoteBuyServiceService {
  mail = "";
  usualdrvrno = false;
  errors: Errors = {
    errorrCode: "",
    actualError: "",
    errorrTitle: "",
    errorrMessage: "",
  };
  sycapayDetailis: SycapayDetails;
  getSycapaycontentResp: GetSycapaycontentResp;
  getSycapaycontentReq: SycapaycontentDTO;
  PurchasePolicyDetailsReq: GetPurchasePolicyDetailsReq = {
    orderid: "",
  };
  PurchasePolicyDetailsResp: GetPurchasePolicyDetailsResp = {
    paymentStatus: false,
    contractNo: "",
    apiStatus: false,
    apiErrorDtls: this.errors,
  };

  subscriptionEnpoint = "api/Subscription";
  healthresp: HealthResponse[] = [];
  usualdrvryes = false;
  paymentType: number;
  buyAutoReq: GetPolicyContractnoautoNonLifeReq | undefined;
  paymentValueFrmForms: PaymentValueFrmForms;
  isPaymentSubmited = false;

  constructor(
    private http: HttpClient,
    private apiService: ApiService,
  ) {}

  GetPurchasePolicyDetails(value: GetPurchasePolicyDetailsReq) {
    return this.apiService
      ._post<
        GetPurchasePolicyDetailsReq,
        GetPurchasePolicyDetailsResp
      >(`${this.subscriptionEnpoint}/GetPurchasePolicyDetails`, value)
      .pipe(
        map((responses) => responses),
        shareReplay(),
      );
  }

  setPurchasePolicyDetailsResp(Resp: GetPurchasePolicyDetailsResp) {
    this.PurchasePolicyDetailsResp = Resp;
  }
  getPurchasePolicyDetailsResp() {
    return this.PurchasePolicyDetailsResp;
  }

  GetSycapaycontent(
    value: GetSycapaycontentAoutoNonLifReq | SycapaycontentDTO,
  ) {
    return this.apiService
      ._post<
        GetSycapaycontentAoutoNonLifReq | SycapaycontentDTO,
        GetSycapaycontentResp
      >(`${this.subscriptionEnpoint}/GetSycapaycontent`, value)
      .pipe(
        map((responses) => responses),
        shareReplay(),
      );
  }

  setSycapaycontentRespValue(getSycapaycontentResp: GetSycapaycontentResp) {
    this.getSycapaycontentResp = getSycapaycontentResp;
  }
  getSycapaycontentRespValue() {
    return this.getSycapaycontentResp;
  }
  setSycapaycontentReqValue(getSycapaycontentResp: SycapaycontentDTO) {
    this.getSycapaycontentReq = getSycapaycontentResp;
  }
  getSycapaycontentReqValue() {
    return this.getSycapaycontentReq;
  }

  BuyApa(values: GetPolicyContractnoApaReq) {
    return this.apiService._post<
      GetPolicyContractnoApaReq,
      GetPolicyContractNoResp
    >(`${this.subscriptionEnpoint}/GetPolicyContractnoAPA`, values);
  }

  BuyLife(values: BuyPolicyContractLife) {
    return this.apiService
      ._post<
        BuyPolicyContractLife,
        GetPolicyContractNoResp
      >(`${this.subscriptionEnpoint}/SaveBeforePaymentLife`, values)
      .pipe(
        map((responses) => responses),
        catchError((error) => throwError(() => new Error(error))),
        shareReplay(),
      );
  }

  BuyNoLife(values: { data: string }) {
    return this.apiService
      ._post<
        { data: string },
        GetPolicyContractNoResp
      >(`${this.subscriptionEnpoint}/SaveBeforePaymentNonLifeMotors`, values)
      .pipe(
        map((responses) => responses),
        catchError((error) => throwError(() => new Error(error))),
        shareReplay(),
      );
  }
  BuyApANoLife(values: GetPolicyContractnoLifeReq) {
    return this.apiService
      ._post<
        GetPolicyContractnoLifeReq,
        GetPolicyContractNoResp
      >(`${this.subscriptionEnpoint}/SaveBeforePaymentNonLifeMotors`, values)
      .pipe(
        map((responses) => responses),
        catchError((error) => throwError(() => new Error(error))),
        shareReplay(),
      );
  }

  BuyPolicyContractnoLife(values: GetPolicyContractnoLifeReq) {
    return this.apiService
      ._post<
        GetPolicyContractnoLifeReq,
        GetPolicyContractNoResp
      >(`${this.subscriptionEnpoint}/GetPolicyContractnoLife`, values)
      .pipe(
        map((responses) => responses),
        catchError((error) => throwError(() => new Error(error))),
        shareReplay(),
      );
  }

  BuyAuto(vlue: GetPolicyContractnoautoNonLifeReq) {
    const urls =
      environment.serverUrl + "api/Subscription/GetPolicyContractnoNonLife";
    const response = this.http.post<GetPolicyContractNoResp>(urls, vlue);
    return response;
  }

  saveBeforePaymentAuto(value: GetPolicyContractnoautoNonLifeReq) {
    return this.apiService
      ._post<
        GetPolicyContractnoautoNonLifeReq,
        SaveBeforePaymentResp
      >(`${this.subscriptionEnpoint}/GetPolicyContractnoNonLife`, value)
      .pipe(
        map((responses) => responses),
        shareReplay(),
      );
  }

  saveBeforePayment(value: SycapaycontentDTO) {
    return this.apiService
      ._post<
        SycapaycontentDTO,
        SaveBeforePaymentResp
      >(`${this.subscriptionEnpoint}/SaveBeforePaymentLife`, value)
      .pipe(
        map((responses) => responses),
        shareReplay(),
      );
  }

  saveBeforePaymentApa(value: { data: string }) {
    return this.apiService
      ._post<
        { data: string },
        SaveBeforePaymentResp
      >(`${this.subscriptionEnpoint}/SaveBeforePaymentNonLifeApa`, value)
      .pipe(
        map((responses) => responses),
        shareReplay(),
      );
  }

  startMobilePayment(data: any) {
    return this.apiService
      ._post<
        StartMobilePaymentDto,
        StartMobilePaymentResp
      >(`${this.subscriptionEnpoint}/StartMobilePayment`, data)
      .pipe(
        map((responses) => responses),
        shareReplay(),
      );
  }

  getCheckPaymentStatus(checkPaymentStatusData: { paymentRef: string }) {
    return this.apiService
      ._post<
        { paymentRef: string },
        CheckPaymentStatusRes
      >(`${this.subscriptionEnpoint}/CheckPaymentStatus`, checkPaymentStatusData)
      .pipe(map((responses) => responses));
  }

  getCheckChapChapPaymentStatus(checkPaymentStatusData: any) {
    return this.apiService
      ._post<
        any,
        CheckChapChapPaymentResp
      >(`${this.subscriptionEnpoint}/CheckChapChapPaymentStatus`, checkPaymentStatusData)
      .pipe(map((responses) => responses));
  }

  getContratNumberLife(data: ContratNumberLifeDto) {
    return this.apiService
      ._post<
        ContratNumberLifeDto,
        GetContratAndCommissionResponse
      >(`${this.subscriptionEnpoint}/GetContratNumber`, data)
      .pipe(map((responses) => responses));
  }

  getChapChapContratNumber(data: ChapChapContratNumberDto) {
    return this.apiService
      ._post<
        ChapChapContratNumberDto,
        any
      >(`${this.subscriptionEnpoint}/GetChapChapContratNumber`, data)
      .pipe(map((responses) => responses));
  }

  postStartCommitionMobilePayment(data: StartCommitionMobilePaymentDto) {
    return this.apiService
      ._post<
        StartCommitionMobilePaymentDto,
        StartCommitionMobilePaymentResp
      >(`${this.subscriptionEnpoint}/StartCommitionMobilePayment`, data)
      .pipe(map((responses) => responses));
  }

  saveBeforePaymentVoyage(value: { data: string }) {
    return this.apiService
      ._post<
        { data: string },
        SaveBeforePaymentResp
      >(`${this.subscriptionEnpoint}/SaveBeforePaymentNonLifeVoyage`, value)
      .pipe(
        map((responses) => responses),
        shareReplay(),
      );
  }

  setemail(email: string) {
    this.mail = email;
  }
  getemail() {
    return this.mail;
  }

  index = 0;
  setindex(index: number) {
    this.index = index;
  }
  getindex() {
    return this.index;
  }

  solidasbuyreq = "";
  g_fnSetsolidasbuyreq(data: string) {
    this.solidasbuyreq = data;
  }

  g_fnGetsolidasbuyreq() {
    return this.solidasbuyreq;
  }

  etudessbuyreq = "";
  g_fnSetetudessbuyreq(data: string) {
    this.etudessbuyreq = data;
  }

  g_fnGetetudessbuyreq() {
    return this.etudessbuyreq;
  }

  retraitebuyreq = "";
  g_fnSetretraitebuyreq(data: string) {
    this.retraitebuyreq = data;
  }

  g_fnGetretraitebuyreq() {
    return this.retraitebuyreq;
  }

  protectabuyreq = "";
  g_fnSetprotectabuyreq(data: string) {
    this.protectabuyreq = data;
  }

  g_fnGetprotectabuyreq() {
    return this.protectabuyreq;
  }

  g_GetbuyAutoreq() {
    return this.buyAutoReq;
  }

  g_SetbuyAutoreq(data: GetPolicyContractnoautoNonLifeReq) {
    this.buyAutoReq = data;
  }

  customerDS: CustomerDS = {
    customerID: 0,
    title: "",
    firstName: "",
    lastName: "",
    emailId: "",
    phoneNumber: "",
    pushMessageIdentifier: "",
    adminComment: "",
    applanguage: "",
    dob: "",
    diapazonID: "",
    oSvrson: "",
  };
  g_GetCustomerRespForbuy() {
    return this.customerDS;
  }
  g_SetCustomerRespForbuy(data: CustomerDS) {
    this.customerDS = data;
  }

  quoteidbuy = "";
  g_GetQuoteIdBuy() {
    return this.quoteidbuy;
  }
  g_SetQuoteIdBuy(data: string) {
    this.quoteidbuy = data;
  }

  productcodebuy = "";
  g_GetProductcodeBuy() {
    return this.productcodebuy;
  }
  g_SetProductcodeBuy(data: string) {
    this.productcodebuy = data;
  }

  getFileType(type: string) {
    if (type == "CSV" || type == "XLS") {
      return DocType.XLS;
    }
    if (type == "XLSX") {
      return DocType.XLSX;
    }
    if (type == "PDF") {
      return DocType.PDF;
    }
    if (type == "JPG") {
      return DocType.JPG;
    }
    if (type == "PNG") {
      return DocType.PNG;
    }
    if (type == "DOCX") {
      return DocType.DOCX;
    }
    return 0;
  }

  address = "";
  setAddress(data: string) {
    this.address = data;
  }
  getAddress() {
    return this.address;
  }

  city = "";
  setcity(data: string) {
    this.city = data;
  }
  getcity() {
    return this.city;
  }

  make = "";
  setmake(data: string) {
    this.make = data;
  }
  getmake() {
    return this.make;
  }

  model = "";
  setmodel(data: string) {
    this.model = data;
  }
  getmodel() {
    return this.model;
  }

  regno = "";
  setregno(data: string) {
    this.regno = data;
  }
  getregno() {
    return this.regno;
  }

  chassis = "";
  setchassis(data: string) {
    this.chassis = data;
  }
  getchassis() {
    return this.chassis;
  }

  certproof = "";
  setcertproof(data: string) {
    this.certproof = data;
  }
  getcertproof() {
    return this.certproof;
  }

  uploadcert = "";
  setuploadcert(data: string) {
    this.uploadcert = data;
  }
  getuploadcert() {
    return this.uploadcert;
  }

  categoryyes = "";
  setcategoryyes(data: string) {
    this.categoryyes = data;
  }
  getcategoryyes() {
    return this.categoryyes;
  }

  categoryno = "";
  setcategoryno(data: string) {
    this.categoryno = data;
  }
  getcategoryno() {
    return this.categoryno;
  }

  numberyes = "";
  setnumberyes(data: string) {
    this.numberyes = data;
  }
  getnumberyes() {
    return this.numberyes;
  }

  numberno = "";
  setnumberno(data: string) {
    this.numberno = data;
  }
  getnumberno() {
    return this.numberno;
  }

  dateObtainedyes = "";
  setdateObtainedyes(data: string) {
    this.dateObtainedyes = data;
  }
  getdateObtainedyes() {
    return this.dateObtainedyes;
  }

  dateObtainedno = "";
  setdateObtainedno(data: string) {
    this.dateObtainedno = data;
  }
  getdateObtainedno() {
    return this.dateObtainedno;
  }

  placeObtainedyes = "";
  setplaceObtainedyes(data: string) {
    this.placeObtainedyes = data;
  }
  getplaceObtainedyes() {
    return this.placeObtainedyes;
  }

  placeObtainedno = "";
  setplaceObtainedno(data: string) {
    this.placeObtainedno = data;
  }
  getplaceObtainedno() {
    return this.placeObtainedno;
  }

  title = "";
  settitle(data: string) {
    this.title = data;
  }
  gettitle() {
    return this.title;
  }

  lastname = "";
  setlastname(data: string) {
    this.lastname = data;
  }
  getlastname() {
    return this.lastname;
  }

  firstname = "";
  setfirstname(data: string) {
    this.firstname = data;
  }
  getfirstname() {
    return this.firstname;
  }

  contact = "";
  setcontact(data: string) {
    this.contact = data;
  }
  getcontact() {
    return this.contact;
  }

  greycard = "";
  setgreycard(data: string) {
    this.greycard = data;
  }
  getgreycard() {
    return this.greycard;
  }

  setusualdrvryes(data: boolean) {
    this.usualdrvryes = data;
  }
  getusualdrvryes() {
    return this.usualdrvryes;
  }

  setusualdrvrno(data: boolean) {
    this.usualdrvrno = data;
  }
  getusualdrvrno() {
    return this.usualdrvrno;
  }

  code = "";
  setEncodetext(EncodeText: string) {
    this.code = EncodeText;
  }
  getEncodetext() {
    return this.code;
  }

  cancerdata = "";
  setCancerData(data: string) {
    this.cancerdata = data;
  }

  getCancerData() {
    return this.cancerdata;
  }

  heartdiseasedata = "";
  setHeartDiseaseData(data: string) {
    this.heartdiseasedata = data;
  }

  getHeartDiseaseData() {
    return this.heartdiseasedata;
  }

  get paymentMethodType() {
    return this.paymentType;
  }

  set paymentMethodType(value: number) {
    this.paymentType = value;
  }

  get sycapayPaymentValueFrmForms() {
    return this.paymentValueFrmForms;
  }

  set sycapayPaymentValueFrmForms(values: PaymentValueFrmForms) {
    this.paymentValueFrmForms = values;
  }

  get isStartPaymentSubmited() {
    return this.isPaymentSubmited;
  }

  set isStartPaymentSubmited(value: boolean) {
    this.isPaymentSubmited = value;
  }
}
