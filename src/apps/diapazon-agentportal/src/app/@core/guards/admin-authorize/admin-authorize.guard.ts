import { AuthService } from "&app/@core/auth/Service/auth.service";
import { PermissionManagerService } from "&app/@core/services/permission-manager/permission-manager.service";
import { Role } from "&app/@shares/models/role";
import { Injectable } from "@angular/core";
import {
  ActivatedRouteSnapshot,
  CanActivate,
  RouterStateSnapshot,
  UrlTree,
} from "@angular/router";
import { Observable } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class AdminAuthorizeGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private permissionManagerService: PermissionManagerService,
  ) {}

  canActivate(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _route: ActivatedRouteSnapshot,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _state: RouterStateSnapshot,
  ):
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    if (
      this.permissionManagerService.getRole() === Role.MANDATAIRE ||
      this.permissionManagerService.getRole() === Role.REPRESENTATIVE_AGENT ||
      this.permissionManagerService.getRole() === Role.AZ_AGENT
    ) {
      return true;
    }
    this.authService.logout();
    return false;
  }
}
