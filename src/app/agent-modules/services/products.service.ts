import { ApiService } from "&app/@core/services/api.service";
import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, map, take, tap } from "rxjs";
import { Products } from "../models/products.model";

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
      ._get<Products>(`${this.serviceInfosEndpoint}/GetProducts`)
      .pipe(
        take(2),
        map((response) => {
          return response;
        }),
        tap((products: Products) => this.productSuject.next(products))
      );
  }

  getProductsByStore(): Observable<Products> {
    return this.products$.pipe(map((products) => products));
  }
}
