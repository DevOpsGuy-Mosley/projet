import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { CustomerDetails } from '../models/AgentPoliciesDS';
import { CustomerDS, CustomerReq, CustomerResp } from '../models/CustomerDS';
import {
  BehaviorSubject,
  Observable,
  catchError,
  map,
  shareReplay,
  take,
  tap,
  throwError,
} from 'rxjs';
import { ApiService } from '&app/@core/services/api.service';

@Injectable({
  providedIn: 'root',
})
export class CustomerServiceService {
  navigfrom: string = 'getquote';
  customersEndpoint = 'api/Agent/GetCustomers';

  dob: string = '';
  id: string = '';
  leaddob: any = undefined;
  mail: any = undefined;

  customersSuject = new BehaviorSubject<CustomerDetails[]>([]);
  customers$: Observable<CustomerDetails[]> =
    this.customersSuject.asObservable();

  customernewdetails: CustomerDetails[] = [];

  constructor(private http: HttpClient, private apiService: ApiService) {
    this.getCustomers().subscribe();
  }

  getCustomers(params?: any): Observable<CustomerDetails[]> {
    return this.apiService._post(`${this.customersEndpoint}`, params).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(() => new Error(error))),
      tap((customers) => this.customersSuject.next(customers))
    );
  }

  getCustomersByStore(): Observable<CustomerDetails[]> {
    return this.customers$.pipe(map((customers) => customers));
  }

  postCustomer(newCustomer: CustomerDS) {
    return this.apiService._post('api-non-dipomble', newCustomer).pipe(
      map((responses) => responses),
      catchError((error) => throwError(() => new Error(error))),
      shareReplay()
    );
  }

  CustomerList(params?: any) {
    let urls = environment.serverUrl + 'api/Agent/GetCustomers';
    let response = this.http.post<CustomerDetails[]>(urls, params);
    return response;
  }

  CustomerDetails(vlue: CustomerReq) {
    let urls = environment.serverUrl + 'api/customer/GetCustomerDetails';
    let response = this.http.post<CustomerResp>(urls, vlue);
    return response;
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
