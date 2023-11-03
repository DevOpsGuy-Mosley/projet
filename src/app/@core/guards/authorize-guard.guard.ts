import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { Observable } from 'rxjs';
import { CookieService } from 'ngx-cookie-service';
import { AuthService } from '&app/Service/auth.service';

@Injectable({
  providedIn: 'root',
})
export class AuthorizeGuardGuard implements CanActivate {
  isAuthenticated: boolean = false;
  constructor(
    private router: Router,
    private cookieService: CookieService,
    private authService: AuthService
  ) {
    this.authService.isLoggedIn$.subscribe((isLogin: boolean) => {
      this.isAuthenticated = isLogin;
    });
  }
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ):
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
console.log('isAuthenticated', this.isAuthenticated)
    if (this.isAuthenticated) {
      return true;
    }
    this.authService.logout()
    return false;
  }
}
