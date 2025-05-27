import { AuthService } from "&app/@core/auth/Service/auth.service";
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
export class AgentAuthorizeGuard implements CanActivate {
  isAuthenticated = false;

  constructor(private authService: AuthService) {
    this.authService.isLoggedIn$?.subscribe((isLogin: boolean) => {
      this.isAuthenticated = isLogin;
    });
  }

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
    if (!this.isAuthenticated) {
      return true;
    }
    this.authService.logout();
    return false;
  }
}
