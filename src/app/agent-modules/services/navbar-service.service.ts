import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class NavbarServiceService {
  private messageSource = new BehaviorSubject<string>("hidden");
  currentMessage = this.messageSource.asObservable();
  currentBtn = "";
  CurrentNavType = "";

  changeMessage(message: string) {
    this.messageSource.next(message);
    this.currentBtn = message;
    console.warn(this.currentBtn);
  }
}
