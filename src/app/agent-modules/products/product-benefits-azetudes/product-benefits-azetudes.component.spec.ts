import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ProductBenefitsAzetudesComponent } from "./product-benefits-azetudes.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { TableModule } from "primeng/table";

describe("ProductBenefitsAzetudesComponent", () => {
  let component: ProductBenefitsAzetudesComponent;
  let fixture: ComponentFixture<ProductBenefitsAzetudesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductBenefitsAzetudesComponent],
      imports: [SharedTestingModules, TableModule, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBenefitsAzetudesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
