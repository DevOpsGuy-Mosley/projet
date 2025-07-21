import {
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HttpEvent,
  HttpErrorResponse,
  HttpEventType,
} from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, catchError, finalize, tap, throwError } from "rxjs";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { AuthService } from "&app/@core/auth/Service/auth.service";
import { Router } from "@angular/router";
import { CommonToasterService } from "&app/@core/services/toaster/common-toaster.service";
import { LocalStorageService } from "&app/@core/services/localStorageService/local-storage.service";
import { SgciAuthService } from "&app/partners/sgci/services/sgci-auth/sgci-auth.service";

@Injectable({
  providedIn: "root",
})
export class UniversalApiInterceptorService implements HttpInterceptor {
  isAuthenticated = false;
  partnerAccessToken: string;
  isIncludePartnerApi = false;
  constructor(
    public loaderSrvice: BasicLoaderService,
    private authService: AuthService,
    private router: Router,
    private commonToasterService: CommonToasterService,
    private localStorageService: LocalStorageService,
    private sgciAuthService: SgciAuthService,
  ) {}

  intercept(
    req: HttpRequest<unknown>,
    next: HttpHandler,
  ): Observable<HttpEvent<unknown>> {
    const token = localStorage.getItem("TOKEN");
    const partnerToken =
      this.localStorageService.getLocalStorage("partnerAccessToken");
    this.loaderSrvice.handleRequestLoading(true);

    this.authService.isLoggedIn$.subscribe((isLogin: boolean) => {
      this.isAuthenticated = isLogin;
    });

    const { url } = req;

    const isSaveBeforePayment = [
      "SaveBeforePaymentNonLifeApa",
      "SaveBeforePaymentNonLifeMotors",
      "SaveBeforePaymentLife",
    ].some((keyword) => url.includes(keyword));

    const isPartnerSGCI = url.includes("partner-sgci");
    const isOcrData = url.includes("OcrData");
    const isPartner = url.includes("partner");
    const isUrlIncludeIs = url.includes("IS");
    this.isIncludePartnerApi =
      isPartnerSGCI || isOcrData || isPartner || isUrlIncludeIs;

    // Helper to build headers
    const buildHeaders = (
      authToken?: string,
      accept = "application/json,image/jpeg,image/png,*/*",
    ) => ({
      "Content-Type": "application/json",
      Accept: accept,
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      "Access-Control-Allow-Origin": "*",
    });

    // Case 1: Authenticated SaveBeforePayment
    if (this.isAuthenticated && isSaveBeforePayment) {
      req = req.clone({ setHeaders: buildHeaders(token) });
      return next.handle(req).pipe((s) => this.handleErrors(s));
    }

    // Case 2: Partner endpoints (SGCI/OCR)
    if (isPartnerSGCI || isOcrData || isPartner) {
      const headers = buildHeaders(
        partnerToken,
        "application/json,image/jpeg,image/png,image/pdf,*/*",
      );
      req = req.clone({ setHeaders: headers });
      return next.handle(req).pipe((s) => this.handleErrors(s, true));
    }

    // Case 3: Generic authenticated request
    if (this.isAuthenticated) {
      req = req.clone({ setHeaders: buildHeaders(token) });
      return next.handle(req).pipe((s) => this.handleErrors(s));
    }

    // Case 4: All other requests
    return next.handle(req).pipe(
      finalize(() => {
        this.loaderSrvice.handleRequestLoading(false);
      }),
    );
  }

  handleErrors(
    source: Observable<HttpEvent<unknown>>,
    isIncludespartner_sgci?: boolean,
  ): Observable<HttpEvent<unknown>> {
    const statusHandlers: Record<number, (error: HttpErrorResponse) => void> = {
      401: (error) => this.handle401(error, isIncludespartner_sgci),
      // 403: (error) => this.handle403(error),
      // 500: (error) => this.handle500(error),
      // 504: (error) => this.handle504(error),
    };

    return source.pipe(
      tap((response) => {
        this.loaderSrvice.handleRequestLoading(true);
        if (response.type === HttpEventType.Response) {
          if (response.status === 200) {
            this.loaderSrvice.handleRequestLoading(false);
          }
        }
      }),
      catchError((error: HttpErrorResponse) => {
        const handler =
          statusHandlers[error.status] ||
          (() => this.handleDefaultError(error));
        handler(error);

        return throwError(() => null);
      }),
      finalize(() => {
        this.loaderSrvice.handleRequestLoading(false);
      }),
    );
  }

  private handle401(
    error: HttpErrorResponse,
    isIncludespartner_sgci?: boolean,
  ): void {
    this.commonToasterService.showToast({
      messageKey: "401_error_message",
      title: `Erreur: ${error.status}`,
      type: "warning",
    });
    if (isIncludespartner_sgci) {
      this.sgciAuthService.logout();
    } else {
      this.authService.logout();
    }
  }

  private handle500(error: HttpErrorResponse): void {
    this.commonToasterService.showToast({
      messageKey: "500_error_message",
      title: `Erreur: ${error.status}`,
      type: "warning",
    });
    this.router.navigate(["Error500Pages"]);
  }

  private handleDefaultError(error: HttpErrorResponse): void {
    if (error.status === 401) {
      this.handle401(error);
    } else if (error.status === 500) {
      if (this.isIncludePartnerApi) {
        this.sgciAuthService.logout();
      } else {
        this.handle500(error);
      }
    }
  }
}
