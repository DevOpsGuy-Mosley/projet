import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ProductBenefitsAzsolidasComponent } from "./product-benefits-azsolidas.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { TableModule } from "primeng/table";

describe("ProductBenefitsAzsolidasComponent", () => {
  let component: ProductBenefitsAzsolidasComponent;
  let fixture: ComponentFixture<ProductBenefitsAzsolidasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductBenefitsAzsolidasComponent],
      imports: [SharedTestingModules, TableModule, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBenefitsAzsolidasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
