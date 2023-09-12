import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { TokenStorageService } from '../services/token-service/token-storage.service';

@Injectable({
  providedIn: 'root'
})

export class AuthorizeGuardGuard implements CanActivate {
  constructor(private router: Router, private tokenStorageService:TokenStorageService) {}
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
      const accessToken =this.tokenStorageService.getAccessToken()
    const agentdetails=  sessionStorage.getItem('agentdetails')
      if (agentdetails !== null ) {
        return true;
      }
      this.router.navigate(['/Login']); 
      return false;
    }
  }
  

