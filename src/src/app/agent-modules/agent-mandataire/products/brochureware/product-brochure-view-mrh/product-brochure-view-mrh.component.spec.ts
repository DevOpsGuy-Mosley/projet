import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ProductBrochureViewMrhComponent } from "./product-brochure-view-mrh.component";

import { By } from "@angular/platform-browser";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { RouterTestingModule } from "@angular/router/testing";
import { of } from "rxjs";
import { MatDialog, MatDialogRef } from "@angular/material/dialog";
import { BrochureShareServiceService } from "&app/agent-modules/services/brochure-share-service.service";
import { MatExpansionModule } from "@angular/material/expansion";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { DebugElement, NO_ERRORS_SCHEMA } from "@angular/core";
import { ProductBrochureShareComponent } from "../../product-brochure-share/product-brochure-share.component";
import { Router } from "@angular/router";
import { routes } from "../brochureware-routing.module";

describe("ProductBrochureViewMrhComponent", () => {
  let component: ProductBrochureViewMrhComponent;
  let fixture: ComponentFixture<ProductBrochureViewMrhComponent>;
  let translateService: TranslateService;

  let dialog: jasmine.SpyObj<MatDialog>;
  let brochureShareServiceService: BrochureShareServiceService;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<ProductBrochureShareComponent>>;
  let router: Router;

  beforeEach(async () => {
    const brochureShareServiceMock = jasmine.createSpyObj(
      "BrochureShareServiceService",
      ["setShareProduct"],
    );
    const dialogMock = jasmine.createSpyObj("MatDialog", ["open"]);

    const routerSpy = jasmine.createSpyObj("Router", [
      "navigate",
      "routerState",
    ]);

    routerSpy.routerState = {
      root: {
        path: "Mandataire/Quotes/GetQuote/quote-getquote-mrh",
        component: ProductBrochureViewMrhComponent,
      },
      // other routes
    }; // Mock the routerState.root

    await TestBed.configureTestingModule({
      declarations: [ProductBrochureViewMrhComponent],
      providers: [
        {
          provide: BrochureShareServiceService,
          useValue: brochureShareServiceMock,
        },
        { provide: MatDialog, useValue: dialogMock },
        { provide: Router, useValue: routerSpy },
      ],
      imports: [
        TranslateModule.forRoot(),
        RouterTestingModule.withRoutes(routes),
        NoopAnimationsModule,
        MatExpansionModule,
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBrochureViewMrhComponent);
    component = fixture.componentInstance;

    translateService = TestBed.inject(TranslateService);
    brochureShareServiceService = TestBed.inject(BrochureShareServiceService);
    dialog = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    router = TestBed.inject(Router);

    translateService.setTranslation("fr", {
      assurance_mrh_subtitle: "Sécurisez votre maison et vos biens",
      get_quote: "RÉALISER UNE SIMULATION",
    });

    translateService.use("fr");

    // Create a spy for the MatDialogRef returned by dialog.open
    dialogRefSpy = jasmine.createSpyObj("MatDialogRef", ["afterClosed"]);
    dialogRefSpy.afterClosed.and.returnValue(of(true)); // Mock the afterClosed method

    // Make the dialog.open spy return the dialogRefSpy
    dialog.open.and.returnValue(dialogRefSpy);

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

    it("should call onShare when button is clicked", () => {
      spyOn(component, "onShare").and.callThrough();

      const button = fixture.debugElement.query(
        By.css('[data-testId="share"]'),
      ).nativeElement;
      button.click();

      expect(component.onShare).toHaveBeenCalledWith("Assurance MRH", "550");
    });

    it("should set productShare and open dialog on onShare call", () => {
      const name = "Assurance MRH";
      const code = "550";

      component.onShare(name, code);

      expect(component.productShare.productName).toBe(name);
      expect(component.productShare.ProductCode).toBe(code);
      expect(brochureShareServiceService.setShareProduct).toHaveBeenCalledWith(
        component.productShare,
      );
      expect(dialog.open).toHaveBeenCalledWith(ProductBrochureShareComponent);
    });

    it("should set productShare and open dialog", () => {
      const name = "Test Product";
      const code = "12345";

      component.onShare(name, code);

      expect(component.productShare.productName).toBe(name);
      expect(component.productShare.ProductCode).toBe(code);
      expect(brochureShareServiceService.setShareProduct).toHaveBeenCalledWith(
        component.productShare,
      );
      expect(dialog.open).toHaveBeenCalledWith(ProductBrochureShareComponent);
    });

    it("should create the component", () => {
      expect(component).toBeTruthy();
    });

    it("should access routerState.root without error", () => {
      expect(() => {
        router.routerState.root;
      }).not.toThrow();
    });
  });

  describe("How do subscribe mrh", () => {
    it("should display translated panel title", () => {
      const panelTitle = fixture.debugElement.query(
        By.css('[data-testId="How-do-subscribe-mrh"]'),
      );
      expect(panelTitle.nativeElement.textContent.trim()).toBe(
        "How_do_subscribe_mrh",
      );
    });

    it("should display translated title inside h5", () => {
      const titleH5 = fixture.debugElement.query(
        By.css('[data-testid="How-do-subscribe-mrh-title"]'),
      );
      expect(titleH5.nativeElement.textContent.trim()).toBe(
        "How_do_subscribe_mrh_title",
      );
    });
    it("should render and translate all How do subscribe mrh list items correctly", () => {
      const listItems: DebugElement[] = fixture.debugElement.queryAll(
        By.css("ul[ data-testId='How-do-subscribe-mrh-list'] li"),
      );
      expect(listItems.length).toBe(5); // There are 5 <li> elements
      expect(listItems[0].nativeElement.textContent.trim()).toBe(
        "How_do_subscribe_mrh01",
      );
      expect(listItems[1].nativeElement.textContent.trim()).toBe(
        "How_do_subscribe_mrh02",
      );
      expect(listItems[2].nativeElement.textContent.trim()).toBe(
        "mrh_prospect_actions:",
      );
      expect(listItems[3].nativeElement.textContent.trim()).toBe(
        "How_do_subscribe_mrh03",
      );
      expect(listItems[4].nativeElement.textContent.trim()).toBe(
        "How_do_subscribe_mrh04",
      );
    });
  });

  describe("should mrh nsubscription conditions", () => {
    it("should display translated panel title", () => {
      const panelTitle = fixture.debugElement.query(
        By.css('[data-testId="mrh-subscription-conditions"]'),
      );
      expect(panelTitle.nativeElement.textContent.trim()).toBe(
        "mrh_subscription_conditions",
      );
    });

    it("should display translated title inside h5", () => {
      const titleH5 = fixture.debugElement.query(
        By.css('[data-testid="mrh-subscription-conditions-title"]'),
      );
      expect(titleH5.nativeElement.textContent.trim()).toBe(
        "mrh_subscription_conditions_title",
      );
    });
    it("should render and translate all How do subscribe mrh list items correctly", () => {
      const listItems: DebugElement[] = fixture.debugElement.queryAll(
        By.css("ul[ data-testId='mrh-subscription-conditions-list'] li"),
      );
      expect(listItems.length).toBe(5); // There are 5 <li> elements
      expect(listItems[0].nativeElement.textContent.trim()).toBe(
        "mrh_subscription_conditions01",
      );
      expect(listItems[1].nativeElement.textContent.trim()).toBe(
        "mrh_subscription_conditions02",
      );
      expect(listItems[2].nativeElement.textContent.trim()).toBe(
        "mrh_subscription_conditions03",
      );
      expect(listItems[3].nativeElement.textContent.trim()).toBe(
        "mrh_subscription_conditions04",
      );
      expect(listItems[4].nativeElement.textContent.trim()).toBe(
        "mrh_subscription_conditions05",
      );
    });
  });

  describe("should who can subscribe question", () => {
    it("should display translated panel title", () => {
      const panelTitle = fixture.debugElement.query(
        By.css('[data-testId="who-can-subscribe-question"]'),
      );
      expect(panelTitle.nativeElement.textContent.trim()).toBe(
        "who_can_subscribe_question",
      );
    });

    it("should display translated title inside h5", () => {
      const titleH5 = fixture.debugElement.query(
        By.css('[data-testid="who-can-subscribe-question-title"]'),
      );
      expect(titleH5.nativeElement.textContent.trim()).toBe(
        "who_can_subscribe_title",
      );
    });
    it("should render and translate all How do subscribe mrh list items correctly", () => {
      const listItems: DebugElement[] = fixture.debugElement.queryAll(
        By.css("ul[ data-testId='who-can-subscribe-question-list'] li"),
      );
      expect(listItems.length).toBe(2); // There are 5 <li> elements
      expect(listItems[0].nativeElement.textContent.trim()).toBe(
        "social_housing",
      );
      expect(listItems[1].nativeElement.textContent.trim()).toBe(
        "village_or_apartment",
      );
    });
  });

  describe("How do subscribe mrh", () => {
    it("should display translated panel title", () => {
      const panelTitle = fixture.debugElement.query(
        By.css('[data-testId="question-risks-covered"]'),
      );
      expect(panelTitle.nativeElement.textContent.trim()).toBe(
        "question_risks_covered",
      );
    });

    it("should display translated title inside h5", () => {
      const titleH5 = fixture.debugElement.query(
        By.css('[data-testid="insured-benefits-title"]'),
      );
      expect(titleH5.nativeElement.textContent.trim()).toBe("insured_benefits");
    });
    it("should render and translate all How do subscribe mrh list items correctly", () => {
      const listItems: DebugElement[] = fixture.debugElement.queryAll(
        By.css("ul[ data-testId='question-risks-covered-list'] li"),
      );
      expect(listItems.length).toBe(10); // There are 5 <li> elements
      expect(listItems[0].nativeElement.textContent.trim()).toBe(
        "basic_guarantees",
      );
      expect(listItems[1].nativeElement.textContent.trim()).toBe(
        "fires_and_annexes",
      );
      expect(listItems[2].nativeElement.textContent.trim()).toBe(
        "electrical_damage",
      );
      expect(listItems[3].nativeElement.textContent.trim()).toBe(
        "icebreakers_and_annexes",
      );
      expect(listItems[4].nativeElement.textContent.trim()).toBe(
        "water_damage",
      );
      expect(listItems[5].nativeElement.textContent.trim()).toBe(
        "flight_and_appendices",
      );
      expect(listItems[6].nativeElement.textContent.trim()).toBe(
        "theft_and_related_items",
      );
      expect(listItems[7].nativeElement.textContent.trim()).toBe(
        "RC_head_of_family",
      );
      expect(listItems[8].nativeElement.textContent.trim()).toBe(
        "building_owner",
      );

      expect(listItems[9].nativeElement.textContent.trim()).toBe(
        "extended_warranties",
      );
    });
  });
});
