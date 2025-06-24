import {
  AbstractControl,
  AsyncValidator,
  ValidationErrors,
} from "@angular/forms";
import { Injectable } from "@angular/core";
import { Observable, catchError, map, of } from "rxjs";
import { LeadsserviceService } from "./leadsservice.service";
import { CustomerServiceService } from "./customer-service.service";

@Injectable({
  providedIn: "root",
})
export class EmailValidatorsService implements AsyncValidator {
  constructor(
    private emailValidatorsService: LeadsserviceService,
    private customerServiceService: CustomerServiceService,
  ) {}

  validate(
    control: AbstractControl,
  ): Promise<ValidationErrors | null> | Observable<ValidationErrors | null> {
    return this.emailValidatorsService
      .uniqueEmailValidators(control.value)
      .pipe(
        map((): ValidationErrors | null => null),
        catchError(() => {
          return of({ uniqueEmail: true });
        }),
      );
  }

  customerEmailValidators(
    control: AbstractControl,
  ): Promise<ValidationErrors | null> | Observable<ValidationErrors | null> {
    return this.customerServiceService
      .uniqueCustomerEmailValidators(control.value)
      .pipe(
        map((data) => {
          if (!data.error) {
            return { uniqueEmail: true };
          } else {
            return null;
          }
        }),
        catchError(() => null as any),
      );
  }
}
