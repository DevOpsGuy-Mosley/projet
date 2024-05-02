import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";
import { CustomerInfos } from "../models/user-modules";

@Injectable({
  providedIn: "root",
})
export class CustomerShareService {
  souscriberType: string;
  customerSuject = new BehaviorSubject<CustomerInfos>({
    emailID: "",
    firstName: "",
    lastName: "",
    phoneNumber: "",
    dateofBirth: "",
  });

  getCustomer(): Observable<CustomerInfos> {
    return this.customerSuject.asObservable();
  }

  setCustomer(customer: CustomerInfos) {
    this.customerSuject.next(customer);
  }

  get souscriberTypeSelected() {
    return this.souscriberType;
  }

  set souscriberTypeSelected(type: string) {
    this.souscriberType = type;
  }
}
