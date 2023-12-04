import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ProductBrochureViewAzsolidasPopuponeComponent } from "./product-brochure-view-azsolidas-popupone.component";

describe("ProductBrochureViewAzsolidasPopuponeComponent", () => {
  let component: ProductBrochureViewAzsolidasPopuponeComponent;
  let fixture: ComponentFixture<ProductBrochureViewAzsolidasPopuponeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductBrochureViewAzsolidasPopuponeComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      ProductBrochureViewAzsolidasPopuponeComponent
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
