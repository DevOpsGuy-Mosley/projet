import { Injectable } from "@angular/core";
import { CanActivate, UrlTree } from "@angular/router";
import { Observable } from "rxjs";
import { AuthService } from "src/app/Service/auth.service";

@Injectable({
  providedIn: "root",
})
export class PaymenttabGuard implements CanActivate {
  constructor(private authService: AuthService) {}
  canActivate():
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    if (this.authService.getGuardFlagPayment) {
      return true;
    } else {
      return false;
    }
  }
}
