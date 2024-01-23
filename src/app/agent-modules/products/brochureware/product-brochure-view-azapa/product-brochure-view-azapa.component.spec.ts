import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ProductBrochureViewAzapaComponent } from "./product-brochure-view-azapa.component";
import { CustomMaterialModule } from "&app/custom-material-ui/custom-material-ui.module";
import { HttpClientModule } from "@angular/common/http";
import { ReactiveFormsModule } from "@angular/forms";
import { BrochureShareServiceService } from "&app/agent-modules/services/brochure-share-service.service";

describe("ProductBrochureViewAzapaComponent", () => {
  let component: ProductBrochureViewAzapaComponent;
  let fixture: ComponentFixture<ProductBrochureViewAzapaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductBrochureViewAzapaComponent],
      providers: [BrochureShareServiceService],
      imports: [ReactiveFormsModule, HttpClientModule, CustomMaterialModule],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBrochureViewAzapaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
