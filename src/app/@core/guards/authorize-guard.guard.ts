import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { TokenStorageService } from '../services/token-service/token-storage.service';
import { AuthService } from '&app/Service/auth.service';

@Injectable({
  providedIn: 'root'
})

export class AuthorizeGuardGuard implements CanActivate {
  constructor(private router: Router, private tokenStorageService:TokenStorageService,) {}
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
      
      const hasAuth = localStorage.getItem("AUTH")
      if (hasAuth==="IS_AUTHEN") {
        return true;
      }
      this.router.navigate(['/Login']); 
      return false;
    }
  }
  

