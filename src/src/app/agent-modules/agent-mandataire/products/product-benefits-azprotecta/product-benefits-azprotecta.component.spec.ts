import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ProductBenefitsAzprotectaComponent } from "./product-benefits-azprotecta.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { TableModule } from "primeng/table";

describe("ProductBenefitsAzprotectaComponent", () => {
  let component: ProductBenefitsAzprotectaComponent;
  let fixture: ComponentFixture<ProductBenefitsAzprotectaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductBenefitsAzprotectaComponent],
      imports: [SharedTestingModules, TableModule, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBenefitsAzprotectaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
