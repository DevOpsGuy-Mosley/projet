import { Injectable } from "@angular/core";
import {
  Customer,
  CustomerDetails,
  CustomerDocumentsReqDto,
  CustomerDocumentsResp,
  TransfertCustomerDTO,
  UniqueEmailRes,
} from "../models/AgentPoliciesDS";
import {
  CustomerDTO,
  CustomerUpdateDTO,
  CustomerReq,
  CustomerResp,
  CustomerDetailsByIdDiapazonResp,
} from "../models/CustomerDS";
import { BehaviorSubject, Observable, catchError, map, of, tap } from "rxjs";
import { ApiService } from "&app/@core/services/api.service";
import { HttpParams } from "@angular/common/http";
import { formatToStandartDate } from "&app/@core/utils/format-date";
import { DatePipe } from "@angular/common";
// import boolean from "@fakerjs/boolean";

@Injectable({
  providedIn: "root",
})
export class CustomerServiceService {
  navigfrom = "getquote";
  agentEndpoint = "api/Agent";
  customerEndpoint = "api/customer";

  dob = "";
  id = "";
  leaddob = "";
  mail = "";
  isLead: boolean;
  customersSuject = new BehaviorSubject<CustomerDetails[]>([]);
  customers$: Observable<CustomerDetails[]> =
    this.customersSuject.asObservable();

  customernewdetails: CustomerDetails[] = [];

  constructor(
    private apiService: ApiService,
    private datepipe: DatePipe,
  ) {
    this.getCustomers().subscribe();
  }

  getCustomers(): Observable<CustomerDetails[]> {
    return this.apiService
      ._get<CustomerDetails[]>(`${this.agentEndpoint}/GetCustomers`)
      .pipe(
        map((response) => {
          response.map((value) => {
            return (value.birthdate = formatToStandartDate(
              value.birthdate,
              this.datepipe,
            ) as string);
          });

          return response.sort(
            (a, b) => Number(b.idDiapazon) - Number(a.idDiapazon),
          );
        }),
        tap((customers) => this.customersSuject.next(customers)),
      );
  }

  getCustomersByStore(): Observable<CustomerDetails[]> {
    return this.customers$.pipe(
      map((customers) =>
        customers.sort((a, b) => Number(b.idDiapazon) - Number(a.idDiapazon)),
      ),
    );
  }

  getCustomerByEmail(email: string) {
    return this.apiService
      ._get<Customer[]>(`${this.agentEndpoint}/GetCustomers`)
      .pipe(
        map((response) =>
          response.find((customer: Customer) => customer.email === email),
        ),
      );
  }

  postCustomer(newCustomer: CustomerDTO) {
    return this.apiService
      ._post(`${this.customerEndpoint}/AddCustomer`, newCustomer)
      .pipe(
        map((responses) => responses),
        catchError((err) => {
          console.error("Update failed", err);
          return of(null); // or throwError(() => err) depending on your use case
        }),
      );
  }

  updateCustomer(newCustomer: CustomerUpdateDTO) {
    return this.apiService
      ._put(`${this.customerEndpoint}/UpdateCustomer`, newCustomer)
      .pipe(
        map((responses) => responses || {}), // fallback to empty object
        catchError((err) => {
          console.error("Update failed", err);
          return of(null); // or throwError(() => err) depending on your use case
        }),
      );
  }

  transfertCustomer(newCustomer: TransfertCustomerDTO) {
    return this.apiService
      ._put(`${this.customerEndpoint}/TransfertCustomer`, newCustomer)
      .pipe(map((responses) => responses));
  }

  getCustomerDetails(params: CustomerReq) {
    return this.apiService
      ._post<
        CustomerReq,
        CustomerResp
      >(`${this.customerEndpoint}/GetCustomerDetails`, params)
      .pipe(map((responses) => responses));
  }

  getCustomerDetailsByIdDiapazon(params: { diapazonId: string }) {
    const option = new HttpParams().set("diapazonId", params.diapazonId);
    return this.apiService
      ._get<CustomerDetailsByIdDiapazonResp>(
        `${this.customerEndpoint}/GetCustomerDetailsByIdDiapazon`,
        option,
      )
      .pipe(map((response) => response));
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

  // uniqueCustomerEmailValidators(email: string) {
  //   const option = new HttpParams().set("email", email);
  //   return this.apiService
  //     ._get<UniqueEmailRes>(`${this.customerEndpoint}/IsCustomerExist`, option)
  //     .pipe(map((response) => response));
  // }

  uniqueCustomerEmailValidators(email: string) {
    const option = new HttpParams().set("email", email);
    return this.apiService
      ._get<UniqueEmailRes>(`${this.customerEndpoint}/IsCustomerExist`, option)
      .pipe(
        map((response) => {
          return { ...response, exists: true };
        }),
        catchError((error) => {
          // Handle the error (log, transform, or return a default value)
          console.log("Email validation error:", error);
          // You can return a default response or a specific error object
          return of({ exists: false, error: true });
        }),
      );
  }

  get isLeadSelected() {
    return this.isLead;
  }

  set isLeadSelected(value: boolean) {
    this.isLead = value;
  }

  getCustomerDocuments(data: CustomerDocumentsReqDto) {
    return this.apiService
      ._post<
        CustomerDocumentsReqDto,
        CustomerDocumentsResp[]
      >(`${this.customerEndpoint}/GetCustomerDocuments`, data)
      .pipe(map((responses) => responses));
  }

  setLeadStatusToClient(data: { emailID: string }) {
    return this.apiService
      ._post<
        { emailID: string },
        any
      >(`${this.customerEndpoint}/SetLeadStatusToClient`, data)
      .pipe(map((responses) => responses));
  }
}
