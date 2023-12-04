import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import {
  CustomerDetails,
  TransfertCustomerDTO,
} from "../models/AgentPoliciesDS";
import { CustomerReq, CustomerResp } from "../models/CustomerDS";
import {
  BehaviorSubject,
  Observable,
  catchError,
  map,
  shareReplay,
  take,
  tap,
  throwError,
} from "rxjs";
import { ApiService } from "&app/@core/services/api.service";
import { CustomerDTO } from "&app/@shares/models/customer";

@Injectable({
  providedIn: "root",
})
export class CustomerServiceService {
  navigfrom = "getquote";
  agentEndpoint = "api/Agent";
  customerEndpoint = "api/customer";

  dob = "";
  id = "";
  leaddob: any = undefined;
  mail: any = undefined;

  customersSuject = new BehaviorSubject<CustomerDetails[]>([]);
  customers$: Observable<CustomerDetails[]> =
    this.customersSuject.asObservable();

  customernewdetails: CustomerDetails[] = [];

  constructor(private apiService: ApiService) {
    this.getCustomers().subscribe();
  }

  getCustomers(params?: any): Observable<CustomerDetails[]> {
    return this.apiService
      ._get(`${this.agentEndpoint}/GetCustomers`, params)
      .pipe(
        map((response: any) => response),
        tap(customers => this.customersSuject.next(customers)),
        shareReplay(),
        catchError((error: any) => throwError(() => new Error(error)))
      );
  }

  getCustomersByStore(): Observable<CustomerDetails[]> {
    return this.customers$.pipe(map(customers => customers));
  }

  postCustomer(newCustomer: CustomerDTO) {
    return this.apiService
      ._post(`${this.customerEndpoint}/AddCustomer`, newCustomer)
      .pipe(
        map(responses => responses),
        catchError(error => throwError(() => new Error(error))),
        shareReplay()
      );
  }

  updateCustomer(newCustomer: CustomerDTO) {
    return this.apiService
      ._put(`${this.customerEndpoint}/UpdateCustomer`, newCustomer)
      .pipe(
        map(responses => responses),
        catchError(error => throwError(() => new Error(error))),
        shareReplay()
      );
  }

  transfertCustomer(newCustomer: TransfertCustomerDTO) {
    return this.apiService
      ._put(`${this.customerEndpoint}/TransfertCustomer`, newCustomer)
      .pipe(
        map(responses => responses),
        catchError(error => throwError(() => new Error(error))),
        shareReplay()
      );
  }

  getCustomerDetails(params: CustomerReq): Observable<CustomerResp> {
    return this.apiService
      ._post(`${this.customerEndpoint}/GetCustomerDetails`, params)
      .pipe(
        map((responses: any) => responses),
        catchError(error => throwError(() => new Error(error)))
      );
  }

  setDob(data: string) {
    this.dob = data;
  }
  getDob() {
    return this.dob;
  }

  setId(data: string) {
    this.id = data;
  }
  getId() {
    return this.id;
  }

  setCustomerList(value: CustomerDetails[]) {
    this.customernewdetails = value;
  }

  getCustomerList() {
    return this.customernewdetails;
  }

  setnavigatio(navivalue: string) {
    this.navigfrom = navivalue;
  }

  get getnavigation() {
    return this.navigfrom;
  }

  setLeadDob(data: string) {
    this.leaddob = data;
  }

  getLeadDob() {
    return this.leaddob;
  }
}
