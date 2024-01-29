import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ProductBrochureViewAzsolidasPopuponeComponent } from "./product-brochure-view-azsolidas-popupone.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("ProductBrochureViewAzsolidasPopuponeComponent", () => {
  let component: ProductBrochureViewAzsolidasPopuponeComponent;
  let fixture: ComponentFixture<ProductBrochureViewAzsolidasPopuponeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductBrochureViewAzsolidasPopuponeComponent],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      ProductBrochureViewAzsolidasPopuponeComponent,
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
