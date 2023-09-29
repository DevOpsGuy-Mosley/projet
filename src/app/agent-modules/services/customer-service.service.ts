import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { CustomerDetails, GetCustomersReq } from '../models/AgentPoliciesDS';
import { CustomerReq, CustomerResp } from '../models/CustomerDS';

@Injectable({
  providedIn: 'root'
})
export class CustomerServiceService {
  dob:string='';
  id:string='';
  leaddob:any=undefined;
  mail:any=undefined;

  navigfrom:string='getquote';
  customernewdetails:CustomerDetails[]=[];


  constructor(private http: HttpClient) { }

  CustomerList(vlue: GetCustomersReq) {

    let urls = environment.serverUrl + "api/Agent/GetCustomers";
    let response = this.http.post<CustomerDetails[]>(urls, vlue);
    return response;
  }

  CustomerDetails(vlue: CustomerReq) {

    let urls = environment.serverUrl + "api/customer/GetCustomerDetails";
    let response = this.http.post<CustomerResp>(urls, vlue);
    return response;
  }
  setDob(data:string){
    this.dob=data;
  }
  getDob(){
    return this.dob;
  }

  setId(data:string){
    this.id=data;
  }
  getId(){
    return this.id;
  }
  setCustomerList(value:CustomerDetails[]){
    this.customernewdetails=value;
  }
  getCustomerList(){
    return this.customernewdetails;
  }

  setnavigatio(navivalue:string)
  {
   this.navigfrom=navivalue;
  }
  get getnavigation()
  {
   return this.navigfrom;
  }

  setLeadDob(data:string){
    this.leaddob=data
  }
  getLeadDob(){
  return this.leaddob;
  }

}
