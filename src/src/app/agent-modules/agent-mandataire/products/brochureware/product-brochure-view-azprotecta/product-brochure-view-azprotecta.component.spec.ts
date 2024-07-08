import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ProductBrochureViewAzprotectaComponent } from "./product-brochure-view-azprotecta.component";
import { BrochureShareServiceService } from "&app/agent-modules/services/brochure-share-service.service";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("ProductBrochureViewAzprotectaComponent", () => {
  let component: ProductBrochureViewAzprotectaComponent;
  let fixture: ComponentFixture<ProductBrochureViewAzprotectaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductBrochureViewAzprotectaComponent],
      providers: [BrochureShareServiceService],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBrochureViewAzprotectaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
