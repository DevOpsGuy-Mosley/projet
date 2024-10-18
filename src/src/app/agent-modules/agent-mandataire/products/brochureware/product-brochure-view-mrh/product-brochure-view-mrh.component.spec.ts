import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ProductBrochureViewMrhComponent } from "./product-brochure-view-mrh.component";

import { By } from "@angular/platform-browser";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { RouterTestingModule } from "@angular/router/testing";
import { of } from "rxjs";
import { MatDialog } from "@angular/material/dialog";
import { BrochureShareServiceService } from "&app/agent-modules/services/brochure-share-service.service";
import { ProductBrochureShareComponent } from "../../product-brochure-share/product-brochure-share.component";

describe("ProductBrochureViewMrhComponent", () => {
  let component: ProductBrochureViewMrhComponent;
  let fixture: ComponentFixture<ProductBrochureViewMrhComponent>;
  let translateService: TranslateService;
  let dialogSpy: jasmine.Spy;
  let serviceSpy: jasmine.Spy;

  beforeEach(async () => {
    const brochureShareServiceStub = jasmine.createSpyObj(
      "BrochureShareServiceService",
      ["setShareProduct"],
    );
    const dialogMock = {
      open: jasmine
        .createSpy("open")
        .and.returnValue({ afterClosed: () => of(true) }),
    };

    await TestBed.configureTestingModule({
      declarations: [ProductBrochureViewMrhComponent],
      providers: [
        { provide: MatDialog, useValue: dialogMock },
        {
          provide: BrochureShareServiceService,
          useValue: brochureShareServiceStub,
        },
      ],
      imports: [TranslateModule.forRoot(), RouterTestingModule],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBrochureViewMrhComponent);
    component = fixture.componentInstance;

    translateService = TestBed.inject(TranslateService);

    translateService.setTranslation("fr", {
      assurance_mrh_subtitle: "Sécurisez votre maison et vos biens",
      get_quote: "RÉALISER UNE SIMULATION",
    });

    translateService.use("fr");

    // serviceSpy = TestBed.inject(BrochureShareServiceService).setShareProduct;
    // dialogSpy = TestBed.inject(MatDialog).open;

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  describe("header container", () => {
    it("should have correct text title", () => {
      // Find the image element by its id
      const titleElement = fixture.debugElement.query(
        By.css("h3[data-testid='title']"),
      ).nativeElement;

      // Check the src attribute of the image element
      expect(titleElement.textContent).toBe("Multirisque Habitation");
    });

    it("should have correct text subtitle", () => {
      // Find the image element by its id
      const titleElement = fixture.debugElement.query(
        By.css("h6[data-testid='subtitle']"),
      ).nativeElement;

      // Check the src attribute of the image element
      expect(titleElement.textContent.trim()).toBe(
        "Sécurisez votre maison et vos biens",
      );
    });

    it("should have correct text button", () => {
      // Find the image element by its id
      const titleElement = fixture.debugElement.query(
        By.css("button[data-testid='getQuote']"),
      ).nativeElement;

      // Check the src attribute of the image element
      expect(titleElement.textContent.trim()).toBe("RÉALISER UNE SIMULATION");
    });

    it("should call onShare with correct arguments when share button is clicked", () => {
      // Spy on the onShare method
      spyOn(component, "onShare");

      // Find the button by the data-testId
      const button = fixture.debugElement.query(
        By.css('[data-testId="share"]'),
      ).nativeElement;

      // Simulate the click event on the button
      button.click();

      // Check if the onShare method has been called with the correct arguments
      expect(component.onShare).toHaveBeenCalledWith("Assurance MRH", "550");
    });

    it('should call onShare when "Share" button is clicked', () => {
      // Spy on the onShare method
      const onShareSpy = spyOn(component, "onShare").and.callThrough();

      // Find the button and trigger a click event
      const shareButton = fixture.debugElement.query(
        By.css('[data-testId="share"]'),
      );
      shareButton.triggerEventHandler("click", null);

      // Check that the onShare method was called with the correct arguments
      expect(onShareSpy).toHaveBeenCalledWith("Assurance MRH", "550");
    });

    // it("should call the setShareProduct method of the service", () => {
    //   // Simulate the button click
    //   const shareButton = fixture.debugElement.query(
    //     By.css('[data-testId="share"]'),
    //   );
    //   shareButton.triggerEventHandler("click", null);

    //   // Verify that the service method was called with the correct productShare object
    //   expect(serviceSpy).toHaveBeenCalledWith({
    //     productName: "Assurance MRH",
    //     ProductCode: "550",
    //   });
    // });

    // it("should open the ProductBrochureShareComponent dialog when onShare is called", () => {
    //   // Simulate the button click
    //   const shareButton = fixture.debugElement.query(
    //     By.css('[data-testId="share"]'),
    //   );
    //   shareButton.triggerEventHandler("click", null);

    //   // Check that the dialog was opened with the correct component
    //   expect(dialogSpy).toHaveBeenCalledWith(ProductBrochureShareComponent);
    // });
  });
});
