import { LocalStorageService } from "&app/@core/services";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import jwt_decode from "jwt-decode";
import { PartnerCustomerProfile } from "../../modules/auth.module";

@Injectable({
  providedIn: "root",
})
export class SgciAuthService {
  constructor(
    private localStorageService: LocalStorageService,
    private router: Router,
  ) {}

  logout() {
    this.localStorageService.removeLocalStorage("partnerAccessToken");
    this.router.navigate(["/Partners/SGCI/Auto"]);
  }

  getPartnerCustomerProfile(): PartnerCustomerProfile {
    const token =
      this.localStorageService.getLocalStorage("partnerAccessToken");
    return jwt_decode(token);
  }
}
