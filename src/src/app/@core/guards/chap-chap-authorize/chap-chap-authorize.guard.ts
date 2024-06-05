/* eslint-disable @typescript-eslint/no-unused-vars */
import { AuthService } from "&app/@core/auth/Service/auth.service";
import { PermissionManagerService } from "&app/@core/services/permission-manager/permission-manager.service";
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
  constructor(
    private authService: AuthService,
    private router: Router,
    private permissionManagerService: PermissionManagerService,
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
  ):
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    if (this.permissionManagerService.getRole() === Role.CHAP_CHAP) {
      return true;
    }
    this.authService.logout();
    return false;
  }
}
