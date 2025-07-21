import { Injectable } from "@angular/core";
import { ValidateOtpResp } from "&app/@core/auth/Model/authModelDS";
import {
  AgentDashBoardReq,
  AgentDashBoardResp,
  csvstringDashboardReq,
  csvstringDashboardResp,
  GetagentPolicyReq,
  PolicyDetails,
  PolicyotpGenerateReq,
  PolicyotpvalidateReq,
  ProfilePolicyReq,
  ProfilePolicyResp,
} from "../models/AgentPoliciesDS";
import { ApiService } from "&app/@core/services/api.service";
import { BehaviorSubject, map, Observable, shareReplay, tap } from "rxjs";
import { Agent } from "../models/subscriptionDS";
import { UserService } from "&app/@core/services/user-service";
import { UserModule } from "&app/@shares";

@Injectable({
  providedIn: "root",
})
export class AgentpoliciesServiceService {
  policyDetails: PolicyDetails;
  profilePolicyResp: ProfilePolicyResp;
  contractNumber: string;
  modifykey: string;
  contractduration: string;
  agentEndpoint = "api/Agent";
  authEndpoint = "api/Auth";

  getagentPolicyReq: GetagentPolicyReq = {
    agentEmail: "",
    agentID: 0,
  };

  agentDtls: UserModule;

  agentPoliciesSuject = new BehaviorSubject<string>("");
  agentPolicies$: Observable<string> = this.agentPoliciesSuject.asObservable();

  constructor(
    private apiService: ApiService,
    private userService: UserService,
  ) {
    this.agentDtls = this.userService.getUserInfos();
    this.getagentPolicyReq.agentEmail = this.agentDtls?.nameid;
    this.getAgentPolicy(this.getagentPolicyReq).subscribe();
  }

  getAgentPolicy(value: GetagentPolicyReq) {
    return this.apiService
      ._post<
        GetagentPolicyReq,
        string
      >(`${this.agentEndpoint}/GetagentPolicy`, value)
      .pipe(
        map((responses) => responses),
        tap((agentPolicies) => this.agentPoliciesSuject.next(agentPolicies)),
      );
  }

  getAgentPolicyByStore(): Observable<string> {
    return this.agentPolicies$.pipe(map((agentQuotes) => agentQuotes));
  }

  getAgents(): Observable<Agent[]> {
    return this.apiService
      ._get<Agent[]>(`${this.agentEndpoint}/getAgents`)
      .pipe(
        map((response) => response),
        shareReplay(),
      );
  }

  CustomerPolicy(value: ProfilePolicyReq): Observable<ProfilePolicyResp> {
    return this.apiService
      ._post<
        ProfilePolicyReq,
        ProfilePolicyResp
      >(`${this.agentEndpoint}/GetCustomerPolicy`, value)
      .pipe(
        map((responses) => responses),
        shareReplay(),
      );
  }

  AgentDashboardDetails(params: AgentDashBoardReq) {
    return this.apiService
      ._post<
        AgentDashBoardReq,
        AgentDashBoardResp
      >(`${this.agentEndpoint}/AgentDashBoardDetails`, params)
      .pipe(
        map((responses) => responses),
        shareReplay(),
      );
  }

  DownloadCsv(value: csvstringDashboardReq) {
    return this.apiService
      ._post<
        csvstringDashboardReq,
        csvstringDashboardResp
      >(`${this.agentEndpoint}/csvstringDashboard`, value)
      .pipe(map((responses) => responses));
  }

  GenerateOtpForPolicy(value: PolicyotpGenerateReq) {
    return this.apiService
      ._post<
        PolicyotpGenerateReq,
        ValidateOtpResp
      >(`${this.authEndpoint}/GenerateCustomerotpPhone`, value)
      .pipe(map((responses) => responses));
  }

  async ValidateOtpForPolicy(value: PolicyotpvalidateReq) {
    return this.apiService
      ._post<
        PolicyotpvalidateReq,
        ValidateOtpResp
      >(`${this.authEndpoint}/ValidateCustomerotpPhone`, value)
      .pipe(map((responses) => responses));
  }

  setCustomerPolicyDetails(value: ProfilePolicyResp) {
    this.profilePolicyResp = value;
  }
  getCustomerPolicyDetails() {
    return this.profilePolicyResp;
  }

  setContractNum(data: string) {
    this.contractNumber = data;
  }
  getContractNum() {
    return this.contractNumber;
  }
  setContractduration(data: string) {
    this.contractduration = data;
  }
  getContractduration() {
    return this.contractduration;
  }

  setModifyId(data: string) {
    this.modifykey = data;
  }

  get getModifyId() {
    return this.modifykey;
  }

  generateotpdata: PolicyotpGenerateReq;
  setOtpGenerateReq(data: PolicyotpGenerateReq) {
    this.generateotpdata = data;
  }
  getOtpGenerateReq() {
    return this.generateotpdata;
  }

  policytype: string;
  setpolicytypefornavigate(data: string) {
    this.policytype = data;
  }
  getpolicytypefornavigate() {
    return this.policytype;
  }

  optionsubscribed: string;
  setoptionsubscribed(data: string) {
    this.optionsubscribed = data;
  }
  getoptionsubscribed() {
    return this.optionsubscribed;
  }

  durationofcontract: number;
  setdurationofcontract(data: number) {
    this.durationofcontract = data;
  }
  getdurationofcontract() {
    return this.durationofcontract;
  }

  guarantee: string;
  setguarantee(data: string) {
    this.guarantee = data;
  }
  getguarantee() {
    return this.guarantee;
  }

  status: string;
  setStatus(data: string) {
    this.status = data;
  }
  getStatus() {
    return this.status;
  }
  deathcapital: number;
  setDeathcapital(data: number) {
    this.deathcapital = data;
  }
  getDeathcapital() {
    return this.deathcapital;
  }
  periodicity: string;
  setPeriodicity(data: string) {
    this.periodicity = data;
  }
  getPeriodicity() {
    return this.periodicity;
  }
  newcontribution: number;
  setNewcontribution(data: number) {
    this.newcontribution = data;
  }
  getNewcontribution() {
    return this.newcontribution;
  }
  gender: string;
  setGender(data: string) {
    this.gender = data;
  }
  getGender() {
    return this.gender;
  }
  idnature: string;
  setIdnature(data: string) {
    this.idnature = data;
  }
  getIdnature() {
    return this.idnature;
  }
  matrimonialstatus: string;
  setMatrimonialstatus(data: string) {
    this.matrimonialstatus = data;
  }
  getMatrimonialstatus() {
    return this.matrimonialstatus;
  }
  bank: string;
  setBank(data: string) {
    this.bank = data;
  }
  getBank() {
    return this.bank;
  }

  statusbind: string;

  setstatusbind(data: string) {
    this.statusbind = data;
  }
  getstatusbind() {
    return this.statusbind;
  }

  periodicitybind: string;
  setperiodicitybind(data: string) {
    this.periodicitybind = data;
  }
  getperiodicitybind() {
    return this.periodicitybind;
  }

  deathcapbind: number;
  setdeathcapbind(data: number) {
    this.deathcapbind = data;
  }
  getdeathcapbind() {
    return this.deathcapbind;
  }

  contrbtnbind: number;
  setcontrbtnbind(data: number) {
    this.contrbtnbind = data;
  }
  getcontrbtnbind() {
    return this.contrbtnbind;
  }

  subscriberlastname: string;
  setsubscriberlastname(data: string) {
    this.subscriberlastname = data;
  }
  getsubscriberlastname() {
    return this.subscriberlastname;
  }

  subscriberfirstname: string;
  setsubscriberfirstname(data: string) {
    this.subscriberfirstname = data;
  }
  getsubscriberfirstname() {
    return this.subscriberfirstname;
  }

  Dob: string;
  setDob(data: string) {
    this.Dob = data;
  }
  getDob() {
    return this.Dob;
  }
  PlaceOfBirth: string;
  setPlaceOfBirth(data: string) {
    this.PlaceOfBirth = data;
  }
  getPlaceOfBirth() {
    return this.PlaceOfBirth;
  }

  IdCardNo: string;
  setIdCardNo(data: string) {
    this.IdCardNo = data;
  }
  getIdCardNo() {
    return this.IdCardNo;
  }
  PhoneNo: string;
  setPhoneNo(data: string) {
    this.PhoneNo = data;
  }
  getPhoneNo() {
    return this.PhoneNo;
  }
  EmailId: string;
  setEmailId(data: string) {
    this.EmailId = data;
  }
  getEmailId() {
    return this.EmailId;
  }
  GeographicalAddress: string;
  setGeographicalAddress(data: string) {
    this.GeographicalAddress = data;
  }
  getGeographicalAddress() {
    return this.GeographicalAddress;
  }
  PostalAddress: string;
  setPostalAddress(data: string) {
    this.PostalAddress = data;
  }
  getPostalAddress() {
    return this.PostalAddress;
  }

  Profession: string;
  setProfession(data: string) {
    this.Profession = data;
  }
  getProfession() {
    return this.Profession;
  }
  Structure: string;
  setStructure(data: string) {
    this.Structure = data;
  }
  getStructure() {
    return this.Structure;
  }

  Agency: string;
  setAgency(data: string) {
    this.Agency = data;
  }
  getAgency() {
    return this.Agency;
  }
  BankAccID2: string;
  setBankAccID2(data: string) {
    this.BankAccID2 = data;
  }
  getBankAccID2() {
    return this.BankAccID2;
  }

  gender2: string;
  setGender2(data: string) {
    this.gender2 = data;
  }
  getGender2() {
    return this.gender2;
  }
  idnature2: string;
  setIdnature2(data: string) {
    this.idnature2 = data;
  }
  getIdnature2() {
    return this.idnature2;
  }
  matrimonialstatus2: string;
  setMatrimonialstatus2(data: string) {
    this.matrimonialstatus2 = data;
  }
  getMatrimonialstatus2() {
    return this.matrimonialstatus2;
  }
  bank2: string;
  setBank2(data: string) {
    this.bank2 = data;
  }
  getBank2() {
    return this.bank2;
  }

  subscriberlastname2: string;
  setsubscriberlastname2(data: string) {
    this.subscriberlastname2 = data;
  }
  getsubscriberlastname2() {
    return this.subscriberlastname2;
  }

  subscriberfirstname2: string;
  setsubscriberfirstname2(data: string) {
    this.subscriberfirstname2 = data;
  }
  getsubscriberfirstname2() {
    return this.subscriberfirstname2;
  }

  Dob2: string;
  setDob2(data: string) {
    this.Dob2 = data;
  }
  getDob2() {
    return this.Dob2;
  }
  PlaceOfBirth2: string;
  setPlaceOfBirth2(data: string) {
    this.PlaceOfBirth2 = data;
  }
  getPlaceOfBirth2() {
    return this.PlaceOfBirth2;
  }

  IdCardNo2: string;
  setIdCardNo2(data: string) {
    this.IdCardNo2 = data;
  }
  getIdCardNo2() {
    return this.IdCardNo2;
  }
  PhoneNo2: string;
  setPhoneNo2(data: string) {
    this.PhoneNo2 = data;
  }
  getPhoneNo2() {
    return this.PhoneNo2;
  }
  EmailId2: string;
  setEmailId2(data: string) {
    this.EmailId2 = data;
  }
  getEmailId2() {
    return this.EmailId2;
  }
  GeographicalAddress2: string;
  setGeographicalAddress2(data: string) {
    this.GeographicalAddress2 = data;
  }
  getGeographicalAddress2() {
    return this.GeographicalAddress2;
  }
  PostalAddress2: string;
  setPostalAddress2(data: string) {
    this.PostalAddress2 = data;
  }
  getPostalAddress2() {
    return this.PostalAddress2;
  }

  Profession2: string;
  setProfession2(data: string) {
    this.Profession2 = data;
  }
  getProfession2() {
    return this.Profession2;
  }
  Structure2: string;
  setStructure2(data: string) {
    this.Structure2 = data;
  }
  getStructure2() {
    return this.Structure2;
  }

  Agency2: string;
  setAgency2(data: string) {
    this.Agency2 = data;
  }
  getAgency2() {
    return this.Agency2;
  }
  BankAccID22: string;
  setBankAccID22(data: string) {
    this.BankAccID22 = data;
  }
  getBankAccID22() {
    return this.BankAccID22;
  }

  capitalipt: string;
  setcapitalipt(data: string) {
    this.capitalipt = data;
  }
  getcapitalipt() {
    return this.capitalipt;
  }
  medfee: number;
  setmedfee(data: number) {
    this.medfee = data;
  }
  getmedfee() {
    return this.medfee;
  }

  make: string;
  setMake(data: string) {
    this.make = data;
  }
  getMake() {
    return this.make;
  }

  model: string;
  setModel(data: string) {
    this.model = data;
  }
  getModel() {
    return this.model;
  }

  regno: string;
  setRegno(data: string) {
    this.regno = data;
  }
  getRegno() {
    return this.regno;
  }

  Tax: string;
  setTax(data: string) {
    this.Tax = data;
  }
  getTax() {
    return this.Tax;
  }
  Fuel: string;
  setFuel(data: string) {
    this.Fuel = data;
  }
  getFuel() {
    return this.Fuel;
  }
  noofseats: number;
  setNoOfSeats(data: number) {
    this.noofseats = data;
  }
  getNoOfSeats() {
    return this.noofseats;
  }
  newValue: number;
  setNewValue(data: number) {
    this.newValue = data;
  }
  getNewValue() {
    return this.newValue;
  }
  marketvalue: number;
  setMarketvalue(data: number) {
    this.marketvalue = data;
  }
  getMarketvalue() {
    return this.marketvalue;
  }

  editmail = "";
  setEditMail(data: string) {
    this.editmail = data;
  }
  getEditMail() {
    return this.editmail;
  }

  editfirstname = "";
  setEditFirstName(data: string) {
    this.editfirstname = data;
  }
  getEditFirstName() {
    return this.editfirstname;
  }

  editlastname = "";
  setEditLastName(data: string) {
    this.editlastname = data;
  }
  getEditLastName() {
    return this.editlastname;
  }
}
