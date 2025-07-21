/* eslint-disable @typescript-eslint/no-unused-vars */

import { PermissionManagerService } from "&app/@core/services/permission-manager/permission-manager.service";

import { UserService } from "&app/@core/services/user-service";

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
export class ChapChapAuthorizeGuard implements CanActivate {
  warningMessage = "";
  constructor(
    private permissionManagerService: PermissionManagerService,
    private userService: UserService, // private commonToasterService: CommonToasterService,
  ) {}

  canActivate(
    _route: ActivatedRouteSnapshot,
    _state: RouterStateSnapshot,
  ):
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    this.userService.getUserInfos();
    const currentRole = this.permissionManagerService.getRole();

    const isValidRole =
      currentRole === Role.CHAP_CHAP ||
      currentRole === Role.MANDATAIRE ||
      currentRole === Role.REPRESENTATIVE_AGENT ||
      currentRole === Role.AZ_AGENT;

    if (isValidRole) {
      return true;
    }

    return false;
  }
}
