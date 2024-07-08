import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ProductBenefitsAzretraiteComponent } from "./product-benefits-azretraite.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("ProductBenefitsAzretraiteComponent", () => {
  let component: ProductBenefitsAzretraiteComponent;
  let fixture: ComponentFixture<ProductBenefitsAzretraiteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductBenefitsAzretraiteComponent],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBenefitsAzretraiteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
