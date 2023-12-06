import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { finalize } from "rxjs/operators";
import { BasicLoaderService } from "./basic-loader.service";
import { TokenStorageService } from "&app/@core/services";
@Injectable({
  providedIn: "root",
})
export class LoaderInterceptorService implements HttpInterceptor {
  constructor(
    public loaderSrvice: BasicLoaderService,
    private tokenStorageService: TokenStorageService
  ) {}

  intercept(
    req: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    this.loaderSrvice.isLoading.next(true);
    this.loaderSrvice.isHeadnavVisible.next(false);
    const accessToken = this.tokenStorageService.getAccessToken();

    const myArray = req.url.split("/");
    if (myArray[3] == "api") {
      const authReq = req.clone({
        setHeaders: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        withCredentials: true,
      });
      return next.handle(authReq).pipe(
        finalize(() => {
          this.loaderSrvice.isLoading.next(false);
          this.loaderSrvice.isHeadnavVisible.next(true);
        })
      );
    } else {
      return next.handle(req).pipe(
        finalize(() => {
          this.loaderSrvice.isLoading.next(false);
          this.loaderSrvice.isHeadnavVisible.next(true);
        })
      );
    }
  }
}
