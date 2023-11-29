import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";
import { CustomerInfos } from "../models/user-modules";

@Injectable({
  providedIn: "root",
})
export class CustomerShareService {
  customerSuject = new BehaviorSubject<CustomerInfos>({
    emailID: "",
    firstName: "",
    lastName: "",
    phoneNumber: "",
    dateofBirth: "",
  });

  constructor() {}

  getCustomer(): Observable<CustomerInfos> {
    return this.customerSuject.asObservable();
  }

  setCustomer(customer: CustomerInfos) {
    this.customerSuject.next(customer);
  }
}
