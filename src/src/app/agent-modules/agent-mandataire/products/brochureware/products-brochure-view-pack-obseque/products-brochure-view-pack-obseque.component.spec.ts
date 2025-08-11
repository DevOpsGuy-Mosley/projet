import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ProductsBrochureViewPackObsequeComponent } from "./products-brochure-view-pack-obseque.component";
import { TranslateModule } from "@ngx-translate/core";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { Router } from "@angular/router";

describe("ProductsBrochureViewPackObsequeComponent", () => {
  let component: ProductsBrochureViewPackObsequeComponent;
  let fixture: ComponentFixture<ProductsBrochureViewPackObsequeComponent>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ProductsBrochureViewPackObsequeComponent,
        BrowserAnimationsModule,
        TranslateModule.forRoot({}),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductsBrochureViewPackObsequeComponent);
    component = fixture.componentInstance;

    router = TestBed.inject(Router);

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  describe("product brochure pack obseque view testing", () => {
    it("should navigate to the correct route on onGetQuote()", () => {
      const navigateSpy = spyOn(router, "navigate"); // Spy on the Router's navigate method
      component.onGetQuoteNow(); // Call the method
      expect(navigateSpy).toHaveBeenCalledWith([
        "/Mandataire/Products/Brochureware/quote-getquote-pack-obseque",
      ]);
    });
  });
});
