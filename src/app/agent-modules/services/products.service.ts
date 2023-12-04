import { ApiService } from "&app/@core/services/api.service";
import { Injectable } from "@angular/core";
import {
  BehaviorSubject,
  Observable,
  catchError,
  map,
  take,
  tap,
  throwError,
} from "rxjs";
import { Products, ProductsModel } from "../models/products.model";

@Injectable({
  providedIn: "root",
})
export class ProductsService {
  productSuject = new BehaviorSubject<Products>({
    directProducts: {
      saving: [
        {
          category: "",
          productCode: 0,
          productKey: "",
          productName: "",
        },
      ],
      funerale: [
        { category: "", productCode: 0, productKey: "", productName: "" },
      ],
    },
  });
  products$: Observable<Products> = this.productSuject.asObservable();

  serviceInfosEndpoint = "/api/InfoService";

  constructor(private apiService: ApiService) {
    this.getProducts().subscribe();
  }

  getProducts(): Observable<Products> {
    return this.apiService
      ._get(`${this.serviceInfosEndpoint}/GetProducts`)
      .pipe(
        take(2),
        map(response => {
          return response;
        }),
        catchError(error => throwError(() => new Error(error))),
        tap((products: Products) => this.productSuject.next(products))
      );
  }

  getProductsByStore(): Observable<Products> {
    return this.products$.pipe(map(products => products));
  }
}
