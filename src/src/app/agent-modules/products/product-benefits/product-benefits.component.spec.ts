import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ProductBenefitsComponent } from "./product-benefits.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { ProductsService } from "&app/agent-modules/services/products.service";

describe("ProductBenefitsComponent", () => {
  let component: ProductBenefitsComponent;
  let fixture: ComponentFixture<ProductBenefitsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductBenefitsComponent],
      providers: [ProductsService],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBenefitsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
