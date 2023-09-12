import {
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HttpEvent,
  HttpErrorResponse,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TokenStorageService } from '../../services/token-service/token-storage.service';
import { EMPTY, Observable, catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UniversalApiInterceptorService implements HttpInterceptor {
  constructor(private tokenStorageService: TokenStorageService) {}

  intercept(req: HttpRequest<unknown>, next: HttpHandler):Observable<HttpEvent<unknown>> {
    const accessToken = this.tokenStorageService.getAccessToken();
    if (accessToken) {
      req = req.clone({
        setHeaders: { Authorization: `Bearer ${accessToken}` },
      });
    }
    return next.handle(req).pipe(s => this.handleErrors(s, req.url));
  }

  private handleErrors(
    source: Observable<HttpEvent<unknown>>,
    urlPath: string
  ): Observable<HttpEvent<unknown>> {
    return source.pipe(
      catchError((error: HttpErrorResponse) => {
        // try to avoid errors on logout
        // therefore we check the url path of '/auth/'
        if (error.status === 401 && !urlPath.includes('/Auth/')) {
          return this.handle401();
        }

        return throwError(() => error);
      })
    );
  }
  
  private handle401():Observable<HttpEvent<unknown>> {
    // this.authFacade.logout();
    this.tokenStorageService.removeTokens()
    return EMPTY;
  }
}
