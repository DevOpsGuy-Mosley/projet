import { filterProducts } from "&app/@core/utils/filter-products";
import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { ProductName, ProductsItem } from "&app/agent-modules/models";
import { ProductsService } from "&app/agent-modules/services/products.service";
import {
  Component,
  Inject,
  OnDestroy,
  OnInit,
  TrackByFunction,
} from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { MatSelectChange } from "@angular/material/select";
import { Subject, takeUntil } from "rxjs";

@Component({
  selector: "app-product-benefits",
  templateUrl: "./product-benefits.component.html",
  styleUrls: ["./product-benefits.component.scss"],
})
export class ProductBenefitsComponent implements OnInit, OnDestroy {
  productName = ProductName;

  azassuretudes = false;
  selected = this.productName.AZ_ASSURE_PROTECT;
  hideRequired = true;

  fgBenefits = this.formBuilder.group({
    ddnPdtSelection: new FormControl(""),
  });

  unsubscribe = new Subject();
  productsList: ProductsItem[] = [
    {
      category: "",
      productCode: 0,
      productKey: "",
      productName: "",
    },
  ];

  constructor(
    private formBuilder: FormBuilder,
    private productsService: ProductsService,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    translateCalendar(this._locale, this._adapter);
  }

  ngOnInit() {
    this.getProducts();
  }

  handleStatusTrackBy: TrackByFunction<ProductsItem> = (index, status) =>
    status.productCode;

  getProducts() {
    this.productsService
      .getProductsByStore()
      .pipe(takeUntil(this.unsubscribe))
      .subscribe((products) => {
        const { funeral, saving } = products.directProducts;
        this.productsList = [...funeral, ...saving];
        this.productsList = this.productsList.filter((data) =>
          filterProducts(data.productName),
        );
        console.log("productsList", this.productsList);
      });
  }

  onSelected(event: MatSelectChange) {
    this.selected = event.value;
  }

  ngOnDestroy(): void {
    this.unsubscribe.next(null);
    this.unsubscribe.complete();
  }
}
