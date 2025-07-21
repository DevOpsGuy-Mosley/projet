import { CountriesService } from "&app/agent-modules/services/countries.service";
import { inject, Injectable } from "@angular/core";
import {
  AbstractControl,
  ValidationErrors,
  AsyncValidator,
} from "@angular/forms";
import { catchError, map, Observable, of } from "rxjs";

@Injectable({ providedIn: "root" })
export class CountryAutocompletionValidator implements AsyncValidator {
  private readonly countriesService = inject(CountriesService);

  validate(control: AbstractControl): Observable<ValidationErrors | null> {
    const countryName = control.value;
    if (!countryName) {
      return of(null);
    }

    return this.countriesService.isCountries(countryName).pipe(
      map((isCountry) => {
        return isCountry ? null : { invalidCountry: true };
      }),
      catchError(() => {
        return of({ invalidCountry: true });
      }),
    );
  }
}
