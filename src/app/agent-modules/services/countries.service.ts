import { ApiService } from '&app/@core/services/api.service';
import { Injectable } from '@angular/core';
import {
  BehaviorSubject,
  Observable,
  catchError,
  map,
  take,
  tap,
  throwError,
} from 'rxjs';
import { CountryModel } from '../models/country.model';
import { CustomerDS } from '../models/CustomerDS';

@Injectable({
  providedIn: 'root',
})
export class CountriesService {
  countriesSuject = new BehaviorSubject<CountryModel[]>([]);
  countries$: Observable<CountryModel[]> = this.countriesSuject.asObservable();

  serviceInfosEndpoint = '/api/InfoService';

  constructor(private apiService: ApiService) {
    this.getCountries().subscribe();
  }

  getCountries(): Observable<CountryModel[]> {
    return this.apiService
      ._get(`${this.serviceInfosEndpoint}/GetCountries`)
      .pipe(
        take(2),
        map(response => {
          return response;
        }),
        catchError((error) => throwError(() => new Error(error))),
        tap((products) => this.countriesSuject.next(products))
      );
  }

  getCountriesByStore(): Observable<CountryModel[]> {
    return this.countries$.pipe(map((countries) => countries));
  }
}
