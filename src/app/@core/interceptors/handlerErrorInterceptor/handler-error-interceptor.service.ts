// import { Logger } from "&app/@core/services/logger/logger.service";
import { AuthService } from "&app/Service/auth.service";
import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpRequest,
} from "@angular/common/http";
import { Injectable } from "@angular/core";
import { ToastrService } from "ngx-toastr";
import { Observable, catchError, throwError } from "rxjs";

// const log = new Logger("AGENT-PORTAL-LOG-ERR");

interface HttpErrorInterface {
  reason?: string;
  message?: string;
  statusText?: string;
  actionError?: string;
  status?: number;
}

@Injectable()
export class HandlerErrorInterceptorService {
  constructor(
    private toaster: ToastrService,
    private authService: AuthService,
  ) {}

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler,
  ): Observable<HttpEvent<unknown>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        let data: HttpErrorInterface = {
          message: error.error.message,
          statusText: error.statusText,
          actionError: error.message,
          status: error.status,
        };

        switch (error.status) {
          case 500:
            /**
             * Open dialog box
             */
            this.toaster.warning(data.reason);
            break;
          case 422:
            /**
             * Open dialog box
             */
            this.toaster.warning(data.reason);
            break;
          case 404:
            /**
             * Open dialog box
             */
            this.toaster.warning(data.reason);
            break;
          case 403:
            if (
              data.message === "Token was not send" ||
              data.message === "Invalid Token"
            ) {
              this.toaster.warning(
                data.message
                  ? data.message
                  : `Vous n'êtes pas autorisé à accéder à cette ressource.`,
                `Accès interdit`,
              );
            }

            if (
              data.message === `Expired JWT Token` ||
              data.message === `Invalid JWT Token`
            ) {
              this.toaster.warning(
                data.message
                  ? data.message
                  : `Votre session a expiré ou votre token est invalide.`,
                `Authentification`,
              );
              this.authService.logout();
            }
            break;
          case 400:
            /**
             * Open dialog box
             */
            this.toaster.warning(data.reason);
            break;
          default:
            data = {
              ...data,
              reason: error && error.error.reason ? error.error.reason : "",
            };
        }

        /**
         * Log message
         */
        // log.error({
        //   status: data?.status,
        //   message: data?.message,
        //   action: data?.actionError,
        // } );

        /**
         * Return request error
         */
        return throwError(error);
      }),
    );
  }
}
