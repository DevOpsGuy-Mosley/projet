import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ProductBenefitsVoyageComponent } from "./product-benefits-voyage.component";
import { TranslationService } from "&app/@core/utils";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
} from "@ngx-translate/core";

describe("ProductBenefitsVoyageComponent", () => {
  let component: ProductBenefitsVoyageComponent;
  let fixture: ComponentFixture<ProductBenefitsVoyageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductBenefitsVoyageComponent],
      providers: [TranslationService],
      imports: [
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBenefitsVoyageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
