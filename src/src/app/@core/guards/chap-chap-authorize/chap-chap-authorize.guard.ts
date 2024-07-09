/* eslint-disable @typescript-eslint/no-unused-vars */
import { AuthService } from "&app/@core/auth/Service/auth.service";
import { PermissionManagerService } from "&app/@core/services/permission-manager/permission-manager.service";
import { CommonToasterService } from "&app/@core/services/toaster/common-toaster.service";
import { UserService } from "&app/@core/services/user-service";
import { TranslationService } from "&app/@core/utils";
import { Role } from "&app/@shares/models/role";
import { Injectable } from "@angular/core";
import {
  ActivatedRouteSnapshot,
  CanActivate,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from "@angular/router";
import { Observable } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class ChapChapAuthorizeGuard implements CanActivate {
  warningMessage = "";
  constructor(
    private authService: AuthService,
    private router: Router,
    private permissionManagerService: PermissionManagerService,
    private userService: UserService,
    private commonToasterService: CommonToasterService,
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
  ):
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    const { reseauPaiement, numeroPaiement } = this.userService.getUserInfos();
    const currentRole = this.permissionManagerService.getRole();

    const isValidRole =
      currentRole === Role.CHAP_CHAP || currentRole === Role.MANDATAIRE;

    const isNumeroPaiementValid = numeroPaiement && numeroPaiement !== "N/D";

    const isReseauPaiementValid = reseauPaiement && reseauPaiement !== "N/D";

    if (isValidRole && isNumeroPaiementValid && isReseauPaiementValid) {
      return true;
    } else if (!isNumeroPaiementValid || !isReseauPaiementValid) {
      this.commonToasterService.showToast({
        messageKey: "numero_payment_valid_warning",
        title: `Erreur`,
        type: "warning",
        timeOut: 8000,
      });
    }
    return false;
  }
}
