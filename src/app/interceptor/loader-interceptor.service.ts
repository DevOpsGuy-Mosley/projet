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
    private tokenStorageService: TokenStorageService,
  ) {}

  intercept(
    req: HttpRequest<unknown>,
    next: HttpHandler,
  ): Observable<HttpEvent<unknown>> {
<<<<<<< HEAD
    this.loaderSrvice.sujectLoader.next(true);
=======
    this.loaderSrvice.isLoading.next(true);
>>>>>>> f1ddbda (fix: fixing agent quote table loading)
    const accessToken = this.tokenStorageService.getAccessToken();

    const myArray = req.url.split("/");
    if (myArray[3] == "api") {
      const authReq = req.clone({
        setHeaders: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
          "Access-Control-Allow-Origin": "*",
        },
        withCredentials: true,
      });
      return next.handle(authReq).pipe(
        finalize(() => {
          this.loaderSrvice.sujectLoader.next(false);
        }),
      );
    } else {
      return next.handle(req).pipe(
        finalize(() => {
          this.loaderSrvice.sujectLoader.next(false);
        }),
      );
    }
  }
}
