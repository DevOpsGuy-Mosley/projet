import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ProductBrochureViewVoyageComponent } from "./product-brochure-view-voyage.component";

describe("ProductBrochureViewVoyageComponent", () => {
  let component: ProductBrochureViewVoyageComponent;
  let fixture: ComponentFixture<ProductBrochureViewVoyageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductBrochureViewVoyageComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBrochureViewVoyageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
