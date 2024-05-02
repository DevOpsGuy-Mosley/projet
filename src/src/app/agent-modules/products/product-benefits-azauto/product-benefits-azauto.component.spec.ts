import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ProductBenefitsAzautoComponent } from "./product-benefits-azauto.component";
import { TranslationService } from "&app/@core/utils";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("ProductBenefitsAzautoComponent", () => {
  let component: ProductBenefitsAzautoComponent;
  let fixture: ComponentFixture<ProductBenefitsAzautoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductBenefitsAzautoComponent],
      providers: [TranslationService],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBenefitsAzautoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
