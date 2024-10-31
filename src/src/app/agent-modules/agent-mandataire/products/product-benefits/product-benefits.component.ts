import { filterProducts } from "&app/@core/utils/filter-products";
import { translateCalendar } from "&app/@core/utils/translate-calendar";
import {
  ProductKey,
  ProductName,
  ProductsItem,
} from "&app/agent-modules/models";
import { ProductsService } from "&app/agent-modules/services/products.service";
import {
  Component,
  Inject,
  OnDestroy,
  OnInit,
  TrackByFunction,
} from "@angular/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { MatLegacySelectChange as MatSelectChange } from "@angular/material/legacy-select";
import { Subject, takeUntil } from "rxjs";

@Component({
  selector: "app-product-benefits",
  templateUrl: "./product-benefits.component.html",
  styleUrls: ["./product-benefits.component.scss"],
})
export class ProductBenefitsComponent implements OnInit, OnDestroy {
  productName = ProductName;
  productKey = ProductKey;

  azassuretudes = false;
  productSelected = {
    category: "NOLIFE",
    productCode: 510,
    productKey: "na",
    productName: "AZ ASSUR APA",
  };
  initialeSelected = this.productName.AZ_ASSUR_APA;
  selected = this.productName.AZ_ASSUR_APA;
  hideRequired = true;

  fgBenefits: FormGroup;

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
    this.handlefgBenefits();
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
          filterProducts(data.productKey),
        );
      });
  }

  onSelected(event: MatSelectChange) {
    this.selected = event.value;
  }

  onChange(product: any) {
    this.productSelected = product;
  }

  ngOnDestroy(): void {
    this.unsubscribe.next(null);
    this.unsubscribe.complete();
  }

  handlefgBenefits() {
    this.fgBenefits = this.formBuilder.group({
      ddnPdtSelection: new FormControl("AZ ASSUR APA"),
    });
  }
}
