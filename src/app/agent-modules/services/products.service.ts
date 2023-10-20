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
import { ProductsModel } from '../models/products.model';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  productSuject = new BehaviorSubject<ProductsModel>({primeProducts:[],otherProducts:[] });
  products$: Observable<ProductsModel> = this.productSuject.asObservable();

  serviceInfosEndpoint = '/api/InfoService';

  constructor(private apiService: ApiService) {
    this.getProducts().subscribe();
  }

  getProducts(): Observable<ProductsModel> {
    return this.apiService
      ._get(`${this.serviceInfosEndpoint}/GetProducts`)
      .pipe(
        take(2),
        map(response => {
          return response;
        }),
        catchError((error) => throwError(() => new Error(error))),
        tap((products:ProductsModel) => this.productSuject.next(products))
      );
  }

  getProductsByStore(): Observable<ProductsModel> {
    return this.products$.pipe(map((products) => products));
  }
}
