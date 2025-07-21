import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ProductBenefitsApaComponent } from "./product-benefits-apa.component";
import { HttpLoaderFactory } from "&app/app.module";
import { HttpClient } from "@angular/common/http";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";

describe("ProductBenefitsApaComponent", () => {
  let component: ProductBenefitsApaComponent;
  let fixture: ComponentFixture<ProductBenefitsApaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductBenefitsApaComponent],
      imports: [
        HttpClientTestingModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useFactory: HttpLoaderFactory,
            deps: [HttpClient],
          },
        }),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBenefitsApaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
