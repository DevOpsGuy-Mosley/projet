import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ProductsBrochureViewPackObsequeComponent } from "./products-brochure-view-pack-obseque.component";

describe("ProductsBrochureViewPackObsequeComponent", () => {
  let component: ProductsBrochureViewPackObsequeComponent;
  let fixture: ComponentFixture<ProductsBrochureViewPackObsequeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsBrochureViewPackObsequeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductsBrochureViewPackObsequeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
