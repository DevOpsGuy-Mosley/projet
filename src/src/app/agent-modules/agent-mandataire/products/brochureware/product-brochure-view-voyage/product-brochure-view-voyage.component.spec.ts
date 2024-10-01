import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ProductBrochureViewVoyageComponent } from "./product-brochure-view-voyage.component";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
  TranslateService,
} from "@ngx-translate/core";
import { By } from "@angular/platform-browser";
import { MatExpansionModule } from "@angular/material/expansion";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { MatDialog, MatDialogModule } from "@angular/material/dialog";
import { RouterTestingModule } from "@angular/router/testing";
import { BrochureShareServiceService } from "&app/agent-modules/services/brochure-share-service.service";
import { ProductBrochureShareComponent } from "../../product-brochure-share/product-brochure-share.component";
import { DebugElement } from "@angular/core";

describe("ProductBrochureViewVoyageComponent", () => {
  let component: ProductBrochureViewVoyageComponent;
  let fixture: ComponentFixture<ProductBrochureViewVoyageComponent>;
  let brochureShareServiceService: jasmine.SpyObj<BrochureShareServiceService>;
  let dialog: jasmine.SpyObj<MatDialog>;
  let shareButton: DebugElement;
  let getQuoteButton: DebugElement;
  let translateService: TranslateService;

  beforeEach(async () => {
    const brochureShareSpy = jasmine.createSpyObj(
      "BrochureShareServiceService",
      ["setShareProduct"],
    );
    const dialogSpy = jasmine.createSpyObj("MatDialog", ["open"]);

    await TestBed.configureTestingModule({
      declarations: [ProductBrochureViewVoyageComponent],
      providers: [
        { provide: BrochureShareServiceService, useValue: brochureShareSpy },
        { provide: MatDialog, useValue: dialogSpy },
      ],
      imports: [
        BrowserAnimationsModule,
        MatExpansionModule,
        MatDialogModule,
        RouterTestingModule,
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: TranslateFakeLoader },
        }),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBrochureViewVoyageComponent);
    component = fixture.componentInstance;
    brochureShareServiceService = TestBed.inject(
      BrochureShareServiceService,
    ) as jasmine.SpyObj<BrochureShareServiceService>;
    dialog = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    translateService = TestBed.inject(TranslateService);

    translateService.setTranslation("fr", {
      travel_insurance_offer_question:
        "Assurance Voyage offre quelles garanties?",
      travel_insurance_offer_text01:
        "Paiement des frais médicaux, d'hospitalisation et chirugicaux",
      travel_insurance_offer_text02:
        "Assistance-rapatriement en cas de maladie ou d'accident",
      travel_insurance_offer_text03: "Paiement de soins dentaires d'urgence",
      travel_insurance_offer_text04:
        "Rapatriement en cas de décès de la'assuré",
      who_can_subscribe_question: "Qui peut souscrire?",
      who_can_subscribe_text: "Toutes personnes âgées de 0 à 60 ans révolus",
      necessary_information_question:
        "Quelles sont les informations nécessaires?",
      necessary_information_text1:
        "Copie de la première page du passeport en cours de validité",
      necessary_information_text2:
        "Adresse postale et contact téléphonique en Côte d'Ivoire",
      necessary_information_text3: "Destination",
      necessary_information_text4: "Date de départ et de retour",
    });

    translateService.use("fr");

    shareButton = fixture.debugElement.query(
      By.css('button[data-testId="share"]'),
    );
    getQuoteButton = fixture.debugElement.query(
      By.css('button[data-testId="getQuote"]'),
    );
    fixture.detectChanges();
  });

  function togglePanel(index: number) {
    const panelHeaders = fixture.debugElement.queryAll(
      By.css("mat-expansion-panel-header"),
    );
    panelHeaders[index].nativeElement.click();
    fixture.detectChanges(); // Apply changes after interaction
  }

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should display voyage view title the correct text title", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("#title"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe("Assurance Voyage");
  });

  it("should display share simulation button text", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("button[data-testId='share']"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe("share");
  });

  it("should display make a simulation button text", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("button[data-testId='getQuote']"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe("get_quote");
  });

  it("should display voyage view subtitle the correct text title", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("#subtitle"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe("voyage_subtitle");
  });
  it("should display voyage offer infos the correct text title", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("div[data-testId='offer-infos']"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe("voyage_offer_infos");
  });

  it("should display travel insurance offer question correct text title", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("mat-panel-title[data-testId='travel-insurance-offer-question']"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe(
      "Assurance Voyage offre quelles garanties?",
    );
  });

  it("should display who can subscribe question correct text title", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("mat-panel-title[data-testId='who-can-subscribe-question']"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe("Qui peut souscrire?");
  });

  it("should display necessary information question correct text title", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("mat-panel-title[data-testId='necessary-information-question']"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe(
      "Quelles sont les informations nécessaires?",
    );
  });

  it("should display travel insurance offer text04 correct text title", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("#travel-insurance-offer-text04"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe(
      "Rapatriement en cas de décès de la'assuré",
    );
  });
  it("should display travel insurance offer text03 correct text title", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("#travel-insurance-offer-text03"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe(
      "Paiement de soins dentaires d'urgence",
    );
  });
  it("should display travel insurance offer text02 correct text title", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("#travel-insurance-offer-text02"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe(
      "Assistance-rapatriement en cas de maladie ou d'accident",
    );
  });

  it("should display travel insurance offer text01 correct text title", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("#travel-insurance-offer-text01"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe(
      "Paiement des frais médicaux, d'hospitalisation et chirugicaux",
    );
  });

  it("should display who cansubscribe text correct text title", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("#who-can-subscribe-text"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe(
      "Toutes personnes âgées de 0 à 60 ans révolus",
    );
  });

  it("should display travel insurance offer text01 correct text title", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("#necessary-information-text1"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe(
      "Copie de la première page du passeport en cours de validité",
    );
  });

  it("should display travel insurance offer text01 correct text title", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("#necessary-information-text2"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe(
      "Adresse postale et contact téléphonique en Côte d'Ivoire",
    );
  });

  it("should display travel insurance offer text01 correct text title", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("#necessary-information-text3"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe("Destination");
  });

  it("should display travel insurance offer text01 correct text title", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("#necessary-information-text4"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe(
      "Date de départ et de retour",
    );
  });

  it("should call setShareProduct and open dialog when onShare is called", () => {
    const name = "Test Product";
    const code = "TP001";

    // Call the method
    component.onShare(name, code);

    // Expect setShareProduct to be called with the correct arguments
    expect(brochureShareServiceService.setShareProduct).toHaveBeenCalledWith({
      productName: name,
      ProductCode: code,
    });

    // Expect the dialog to be opened with ProductBrochureShareComponent
    expect(dialog.open).toHaveBeenCalledWith(ProductBrochureShareComponent);
  });

  it("should call onShare with correct parameters when share button is clicked", () => {
    // Spy on the onShare method
    spyOn(component, "onShare");

    // Simulate a click on the share button
    shareButton.triggerEventHandler("click", null);

    // Assert that onShare was called with the correct arguments
    expect(component.onShare).toHaveBeenCalledWith("Assurance Voyage", "500");
  });

  // it("should have correct routerLink for the get quote button", () => {
  //   const routerLink = getQuoteButton.attributes["ng-reflect-router-link"];

  //   // Verify that the routerLink contains the expected partial path
  //   expect(routerLink).toContain("quote-getquote-solidas");
  // });

  it("should render translated questions and texts", () => {
    // Check the text content of the first panel
    const travelInsurancePanel = fixture.debugElement.query(
      By.css('[data-testId="travel-insurance-offer-question"]'),
    );
    expect(travelInsurancePanel.nativeElement.textContent.trim()).toBe(
      "Assurance Voyage offre quelles garanties?",
    );

    // Check that the text content is rendered correctly within the list items
    const listItem01 = fixture.debugElement.query(
      By.css("#travel-insurance-offer-text01"),
    );
    expect(listItem01.nativeElement.textContent.trim()).toBe(
      "Paiement des frais médicaux, d'hospitalisation et chirugicaux",
    );

    const listItem02 = fixture.debugElement.query(
      By.css("#travel-insurance-offer-text02"),
    );
    expect(listItem02.nativeElement.textContent.trim()).toBe(
      "Assistance-rapatriement en cas de maladie ou d'accident",
    );
  });

  it("should expand and collapse the panels", () => {
    const expansionPanelHeaders = fixture.debugElement.queryAll(
      By.css("mat-expansion-panel-header"),
    );

    // Initially, the panels should be collapsed
    expansionPanelHeaders.forEach((panel) => {
      expect(panel.nativeElement.classList).not.toContain("mat-expanded");
    });

    // Simulate click to expand the first panel
    expansionPanelHeaders[0].nativeElement.click();
    fixture.detectChanges();

    // After clicking, the first panel should be expanded
    expect(expansionPanelHeaders[0].nativeElement.classList).toContain(
      "mat-expanded",
    );
  });

  it("should render the second panel and its content correctly", () => {
    const secondPanelQuestion = fixture.debugElement.query(
      By.css('[data-testId="who-can-subscribe-question"]'),
    );
    expect(secondPanelQuestion.nativeElement.textContent.trim()).toBe(
      "Qui peut souscrire?",
    );

    const secondPanelContent = fixture.debugElement.query(
      By.css("#who-can-subscribe-text"),
    );
    expect(secondPanelContent.nativeElement.textContent.trim()).toBe(
      "Toutes personnes âgées de 0 à 60 ans révolus",
    );
  });

  it("should render the third panel and its list items correctly", () => {
    const necessaryInfoPanel = fixture.debugElement.query(
      By.css('[data-testId="necessary-information-question"]'),
    );
    expect(necessaryInfoPanel.nativeElement.textContent.trim()).toBe(
      "Quelles sont les informations nécessaires?",
    );

    const listItem1 = fixture.debugElement.query(
      By.css("#necessary-information-text1"),
    );
    expect(listItem1.nativeElement.textContent.trim()).toBe(
      "Copie de la première page du passeport en cours de validité",
    );

    const listItem2 = fixture.debugElement.query(
      By.css("#necessary-information-text2"),
    );
    expect(listItem2.nativeElement.textContent.trim()).toBe(
      "Adresse postale et contact téléphonique en Côte d'Ivoire",
    );
  });

  it("should expand and collapse the panels on click", () => {
    const panelHeaders = fixture.debugElement.queryAll(
      By.css("mat-expansion-panel-header"),
    );

    // Initially, all panels should be collapsed
    panelHeaders.forEach((panel) => {
      expect(panel.nativeElement.classList).not.toContain("mat-expanded");
    });

    // Simulate clicking to expand the first panel
    togglePanel(0);
    expect(panelHeaders[0].nativeElement.classList).toContain("mat-expanded");

    // Simulate clicking to collapse the first panel
    togglePanel(0);
    expect(panelHeaders[0].nativeElement.classList).not.toContain(
      "mat-expanded",
    );
  });
});
