import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { TokenStorageService } from '../services/token-service/token-storage.service';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root'
})

export class AuthorizeGuardGuard implements CanActivate {
  constructor(private router: Router, private cookieService:CookieService,) {}
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
      
      const hasAuth = localStorage.getItem("AUTH")
       const token = this.cookieService.get('CURRENT_USER')
      if (hasAuth ==="IS_AUTHENTICATED"&& !!token) {
        return true;
      }
      this.router.navigate(['/Login']); 
      return false;
    }
  }
  

