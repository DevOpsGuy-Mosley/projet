import {
  AbstractControl,
  AsyncValidator,
  ValidationErrors,
} from "@angular/forms";
import { Injectable } from "@angular/core";
import { Observable, catchError, map, of } from "rxjs";
import { LeadsserviceService } from "./leadsservice.service";

@Injectable({
  providedIn: "root",
})
export class EmailValidatorsService implements AsyncValidator {
  constructor(private emailValidatorsService: LeadsserviceService) {}

  validate(
    control: AbstractControl,
  ): Promise<ValidationErrors | null> | Observable<ValidationErrors | null> {
    return this.emailValidatorsService
      .uniqueEmailValidators(control.value)
      .pipe(
        map((_) => (_ ? null : { uniqueEmail: true })),
        catchError(() => {
          return of({ uniqueEmail: true });
        }),
      );
  }
}
