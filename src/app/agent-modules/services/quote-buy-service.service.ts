import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Errors } from '../models/commonDS';
import { CustomerDS, CustomerResp } from '../models/CustomerDS';
import { DocType, Files } from '../models/InfoServiceDS';
import { GetPolicyContractnoApaReq, GetPolicyContractnoautoNonLifeReq, GetPolicyContractnoLifeReq, GetPolicyContractnoNonLifeReq, GetPolicyContractNoResp, GetPurchasePolicyDetailsReq, GetPurchasePolicyDetailsResp, GetSycapaycontentReq, GetSycapaycontentResp, HealthResponse, SycapayHtmlDetealis } from '../models/subscriptionDS';
import { ApiService } from '&app/@core/services/api.service';
import { Observable, catchError, map, shareReplay, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class QuoteBuyServiceService {
  mail: string;
  errors: Errors = {
    errorrCode: '',
    actualError: '',
    errorrTitle: '',
    errorrMessage: ''
  }
  sycapayHtmlDetealis: SycapayHtmlDetealis = {
    url: '',
    amount: '',
    token: '',
    sucessurl: '',
    failureurl: '',
    telephonno: '',
    lastname: '',
    firstname: '',
    numcommande: '',
    marchandid: '',
    email: ''
  }
  getSycapaycontentResp: GetSycapaycontentResp = {
    token: '',
    apiStatus: false,
    apiErrorDtls: this.errors,
    htmlDetealis: this.sycapayHtmlDetealis
  };
  getSycapaycontentReq: GetSycapaycontentReq = {
    customerEmail: '',
    productCode: '',
    serializeContents: '',
    amount: 0,
    mobileNo: '',
    subscriptionProductType: 3,
    paymentMethodType: 0
  }
  PurchasePolicyDetailsReq: GetPurchasePolicyDetailsReq = {
    orderid: ''
  }
  PurchasePolicyDetailsResp: GetPurchasePolicyDetailsResp = {
    paymentStatus: false,
    contractNo: '',
    apiStatus: false,
    apiErrorDtls: this.errors
  }

  subscriptionEnpoint ='api/Subscription'

  constructor(private http: HttpClient, private apiService:ApiService) { }

  GetPurchasePolicyDetails(value: GetPurchasePolicyDetailsReq) {
    let urls = environment.serverUrl + "api/Subscription/GetPurchasePolicyDetails";
    let response = this.http.post<GetPurchasePolicyDetailsResp>(urls, value);
    return response;
  }
  setPurchasePolicyDetailsResp(Resp: GetPurchasePolicyDetailsResp) {
    this.PurchasePolicyDetailsResp = Resp;
  }
  getPurchasePolicyDetailsResp() {
    return this.PurchasePolicyDetailsResp;
  }

  GetSycapaycontent(value: GetSycapaycontentReq):Observable<any> {
    return this.apiService._post(`${this.subscriptionEnpoint}/GetSycapaycontent`, value).pipe(
      map((responses) => responses),
      catchError((error) => throwError(() => new Error(error))),
      shareReplay()
    );
  }

  setSycapaycontentRespValue(getSycapaycontentResp: GetSycapaycontentResp) {
    this.getSycapaycontentResp = getSycapaycontentResp;
  }
  getSycapaycontentRespValue() {
    return this.getSycapaycontentResp;
  }
  setSycapaycontentReqValue(getSycapaycontentResp: GetSycapaycontentReq) {
    this.getSycapaycontentReq = getSycapaycontentResp;
  }
  getSycapaycontentReqValue() {
    return this.getSycapaycontentReq;
  }

  BuyApa(vlue: GetPolicyContractnoApaReq) {

    let urls = environment.serverUrl + "api/Subscription/GetPolicyContractnoAPA";
    let response = this.http.post<GetPolicyContractNoResp>(urls, vlue);
    return response;
  }

  BuyLife(values: GetPolicyContractnoLifeReq):Observable<any> {
    return this.apiService._post(`${this.subscriptionEnpoint}/GetPolicyContractnoLife`, values).pipe(
      map((responses) => responses),
      catchError((error) => throwError(() => new Error(error))),
      shareReplay()
    );
  }

  BuyAuto(vlue: GetPolicyContractnoautoNonLifeReq) {
    let urls = environment.serverUrl + "api/Subscription/GetPolicyContractnoNonLife";
    let response = this.http.post<GetPolicyContractNoResp>(urls, vlue);
    return response;
  }

  setemail(email: string) {
    this.mail = email;
  }
  getemail() {
    return this.mail;
  }

  index: number = 0;
  setindex(index: number) {
    this.index = index
  }
  getindex() {
    return this.index;
  }

  solidasbuyreq: string = '';
  g_fnSetsolidasbuyreq(data: string) {
    this.solidasbuyreq = data;
  }

  g_fnGetsolidasbuyreq() {
    return this.solidasbuyreq;
  }

  etudessbuyreq: string = '';
  g_fnSetetudessbuyreq(data: string) {
    this.etudessbuyreq = data;
  }

  g_fnGetetudessbuyreq() {
    return this.etudessbuyreq;
  }

  retraitebuyreq: string = '';
  g_fnSetretraitebuyreq(data: string) {
    this.retraitebuyreq = data;
  }

  g_fnGetretraitebuyreq() {
    return this.retraitebuyreq;
  }

  protectabuyreq: string = '';
  g_fnSetprotectabuyreq(data: string) {
    this.protectabuyreq = data;
  }

  g_fnGetprotectabuyreq() {
    return this.protectabuyreq;
  }


  healthresp: HealthResponse[] = [];

  buyAutoReq: GetPolicyContractnoautoNonLifeReq
  g_GetbuyAutoreq() {
    return this.buyAutoReq;

  }

  g_SetbuyAutoreq(data: GetPolicyContractnoautoNonLifeReq) {
    this.buyAutoReq = data;
  }


  customerDS: CustomerDS = {
    customerID: 0,
    title: '',
    firstName: '',
    lastName: '',
    emailId: '',
    phoneNumber: '',
    pushMessageIdentifier: '',
    adminComment: '',
    applanguage: '',
    dob: '',
    diapazonID: '',
    oSvrson: ''
  };
  g_GetCustomerRespForbuy() {
    return this.customerDS;
  }
  g_SetCustomerRespForbuy(data: CustomerDS) {
    this.customerDS = data;
  }



  quoteidbuy: string = '';
  g_GetQuoteIdBuy() {
    return this.quoteidbuy;
  }
  g_SetQuoteIdBuy(data: string) {
    this.quoteidbuy = data;
  }

  productcodebuy: string = '';
  g_GetProductcodeBuy() {
    return this.productcodebuy;
  }
  g_SetProductcodeBuy(data: string) {
    this.productcodebuy = data;
  }

  getFileType(type: string) {
    if (type == "CSV" || type == "XLS") {
      return DocType.XLS
    }
    if (type == "XLSX") {
      return DocType.XLSX
    }
    if (type == "PDF") {
      return DocType.PDF
    }
    if (type == "JPG") {
      return DocType.JPG
    }
    if (type == "PNG") {
      return DocType.PNG
    }
    if (type == "DOCX") {
      return DocType.DOCX
    }
    return 0;
  }

  address: string = '';
  setAddress(data: string) {
    this.address = data;
  }
  getAddress() {
    return this.address;
  }

  city: string = '';
  setcity(data: string) {
    this.city = data;
  }
  getcity() {
    return this.city;
  }

  make: string = '';
  setmake(data: string) {
    this.make = data;
  }
  getmake() {
    return this.make;
  }

  model: string = '';
  setmodel(data: string) {
    this.model = data;
  }
  getmodel() {
    return this.model;
  }


  regno: string = '';
  setregno(data: string) {
    this.regno = data;
  }
  getregno() {
    return this.regno;
  }

  chassis: string = '';
  setchassis(data: string) {
    this.chassis = data;
  }
  getchassis() {
    return this.chassis;
  }

  certproof: string = '';
  setcertproof(data: string) {
    this.certproof = data;
  }
  getcertproof() {
    return this.certproof;
  }

  uploadcert: string = '';
  setuploadcert(data: string) {
    this.uploadcert = data;
  }
  getuploadcert() {
    return this.uploadcert;
  }

  categoryyes: string = '';
  setcategoryyes(data: string) {
    this.categoryyes = data;
  }
  getcategoryyes() {
    return this.categoryyes;
  }

  categoryno: string = '';
  setcategoryno(data: string) {
    this.categoryno = data;
  }
  getcategoryno() {
    return this.categoryno;
  }

  numberyes: string = '';
  setnumberyes(data: string) {
    this.numberyes = data;
  }
  getnumberyes() {
    return this.numberyes;
  }

  numberno: string = '';
  setnumberno(data: string) {
    this.numberno = data;
  }
  getnumberno() {
    return this.numberno;
  }

  dateObtainedyes: string = '';
  setdateObtainedyes(data: string) {
    this.dateObtainedyes = data;
  }
  getdateObtainedyes() {
    return this.dateObtainedyes;
  }

  dateObtainedno: string = '';
  setdateObtainedno(data: string) {
    this.dateObtainedno = data;
  }
  getdateObtainedno() {
    return this.dateObtainedno;
  }

  placeObtainedyes: string = '';
  setplaceObtainedyes(data: string) {
    this.placeObtainedyes = data;
  }
  getplaceObtainedyes() {
    return this.placeObtainedyes;
  }

  placeObtainedno: string = '';
  setplaceObtainedno(data: string) {
    this.placeObtainedno = data;
  }
  getplaceObtainedno() {
    return this.placeObtainedno;
  }

  title: string = '';
  settitle(data: string) {
    this.title = data;
  }
  gettitle() {
    return this.title;
  }

  lastname: string = '';
  setlastname(data: string) {
    this.lastname = data;
  }
  getlastname() {
    return this.lastname;
  }

  firstname: string = '';
  setfirstname(data: string) {
    this.firstname = data;
  }
  getfirstname() {
    return this.firstname;
  }

  contact: string = '';
  setcontact(data: string) {
    this.contact = data;
  }
  getcontact() {
    return this.contact;
  }

  greycard: string = '';
  setgreycard(data: string) {
    this.greycard = data;
  }
  getgreycard() {
    return this.greycard;
  }

  usualdrvryes: boolean;
  setusualdrvryes(data: boolean) {
    this.usualdrvryes = data;
  }
  getusualdrvryes() {
    return this.usualdrvryes;
  }

  usualdrvrno: boolean;
  setusualdrvrno(data: boolean) {
    this.usualdrvrno = data;
  }
  getusualdrvrno() {
    return this.usualdrvrno;
  }

  code: string = '';
  setEncodetext(EncodeText: string) {
    this.code = EncodeText;
  }
  getEncodetext() {
    return this.code;
  }

  cancerdata:string='';
  setCancerData(data:string){
this.cancerdata=data;
  }

  getCancerData(){
return this.cancerdata;
  }

  heartdiseasedata:string='';
  setHeartDiseaseData(data:string){
this.heartdiseasedata=data;
  }

  getHeartDiseaseData(){
return this.heartdiseasedata;
  }
}
