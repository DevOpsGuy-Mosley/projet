import { ApiService } from "&app/@core/services/api.service";
import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, map, take, tap } from "rxjs";
import { CountryModel } from "../models/country.model";

@Injectable({
  providedIn: "root",
})
export class CountriesService {
  countriesSuject = new BehaviorSubject<CountryModel[]>([]);
  countries$: Observable<CountryModel[]> = this.countriesSuject.asObservable();

  serviceInfosEndpoint = "api/InfoService";

  constructor(private apiService: ApiService) {
    this.getCountries().subscribe();
  }

  getCountries(): Observable<CountryModel[]> {
    return this.apiService
      ._get<CountryModel[]>(`${this.serviceInfosEndpoint}/GetCountries`)
      .pipe(
        take(2),
        map((response) => {
          return response;
        }),
        tap((products) => this.countriesSuject.next(products)),
      );
  }

  getCountriesByStore(): Observable<CountryModel[]> {
    return this.countries$.pipe(map((countries) => countries));
  }

  isCountries(countryValue: string) {
    return this.countries$.pipe(
      map((countries) => {
        const country = countries.find(
          (country) => country.name_fr === countryValue,
        );

        return !!country;
      }),
    );
  }
}
