import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteComponent } from "./quote-getquote.component";
import { MatCardModule } from "@angular/material/card";
import { RouterTestingModule } from "@angular/router/testing";
import { By } from "@angular/platform-browser";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
  TranslateService,
} from "@ngx-translate/core";
import { Router, UrlTree } from "@angular/router";

describe("QuoteGetquoteComponent", () => {
  let component: QuoteGetquoteComponent;
  let fixture: ComponentFixture<QuoteGetquoteComponent>;
  let translateService: TranslateService;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteComponent],
      imports: [
        MatCardModule,
        RouterTestingModule,
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: TranslateFakeLoader },
        }),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteComponent);
    component = fixture.componentInstance;
    // Inject the TranslateService
    translateService = TestBed.inject(TranslateService);

    // Set the translation manually if using the TranslateFakeLoader
    translateService.setTranslation("fr", {
      etudes_subtitle: "Préserver leur avenir maintenant",
      create_quote: "CRÉER UN DEVIS",
      solidas_subtitle: "Anticipez les frais funéraires dès aujourd'hui",
      retraite_subtitle: "Souriez, restez zen ! Vous êtes assuré de A à Z",
      apa_subtitle: "A vos côtés pour chaque défi routier",
      auto_subtitle: "Nous vous assurons à chaque kilomètre !",
      protecta_subtitle: "Anticiper et vivre en paix",
      voyage_subtitle: "Voyagez , rassuré SanlamAllianz s'occupe de tout",
      assurance_mrh_subtitle: "Sécurisez votre maison et vos biens",
      assurance_molo_molo_subtitle:
        "Parce que tout le monde mérite une protection, sans exception",
    });

    // Use the default language
    translateService.use("fr");
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });
  describe("get quote component testing ", () => {
    it("should create", () => {
      expect(component).toBeTruthy();
    });

    describe("AZ Assur Etudes card view testing ", () => {
      it("should have az etude the correct image source", () => {
        // Find the image element by its id
        const imgElement = fixture.debugElement.query(
          By.css("#az-etude-image"),
        ).nativeElement;

        // Check the src attribute of the image element
        expect(imgElement.src).toBe(
          "http://localhost:9877/assets/images/product_edutes.png",
        );
      });

      it("should have az etude the correct text title", () => {
        // Find the image element by its id
        const titleElement = fixture.debugElement.query(
          By.css("#az-etude-title"),
        ).nativeElement;

        // Check the src attribute of the image element
        expect(titleElement.textContent).toBe("Assurance Etudes");
      });

      it("should display az etude subtitle  text in French", () => {
        const subtitleElement = fixture.debugElement.query(
          By.css("#az-etude-subtile-title"),
        ).nativeElement;
        expect(subtitleElement.textContent.trim()).toBe(
          "Préserver leur avenir maintenant",
        );
      });

      it("should display az etude button text in French", () => {
        const subtitleElement = fixture.debugElement.query(
          By.css("#az-etude-button"),
        ).nativeElement;
        expect(subtitleElement.textContent.trim()).toBe("CRÉER UN DEVIS");
      });

      it("should navigate to create qoute etude on button click", () => {
        spyOn(router, "navigateByUrl");

        const button =
          fixture.debugElement.nativeElement.querySelector("#az-etude-button");
        button.click();

        const expectedUrlTree: UrlTree = router.createUrlTree([
          component.pathQuotes.quoteGetquoteEtudes,
        ]);

        // Use jasmine.objectContaining to match the options object
        expect(router.navigateByUrl).toHaveBeenCalledWith(
          expectedUrlTree,
          jasmine.objectContaining({
            skipLocationChange: false,
            replaceUrl: false,
            state: undefined,
          }),
        );
      });
    });

    describe("Assurance Obsèques Solidas card view testing ", () => {
      it("should have AZ Assur Solidas the correct image source", () => {
        // Find the image element by its id
        const imgElement = fixture.debugElement.query(
          By.css("#az-assur-solidas-img"),
        ).nativeElement;

        // Check the src attribute of the image element
        expect(imgElement.src).toBe(
          "http://localhost:9877/assets/images/product_solidas.png",
        );
      });

      it("should have Assurance Obsèques Solidas the correct text title", () => {
        // Find the image element by its id
        const titleElement = fixture.debugElement.query(
          By.css("#az-assur-solidas-title"),
        ).nativeElement;

        // Check the src attribute of the image element
        expect(titleElement.textContent).toBe("Assurance Obsèques Solidas");
      });

      it("should display Assurance Obsèques Solidas subtitle  text in French", () => {
        const subtitleElement = fixture.debugElement.query(
          By.css("#az-assur-solidas-subtitle"),
        ).nativeElement;
        expect(subtitleElement.textContent.trim()).toBe(
          "Anticipez les frais funéraires dès aujourd'hui",
        );
      });

      it("should display AZ Assur Solidas button text in French", () => {
        const subtitleElement = fixture.debugElement.query(
          By.css("#az-assur-solidas-button"),
        ).nativeElement;
        expect(subtitleElement.textContent.trim()).toBe("CRÉER UN DEVIS");
      });

      it("should navigate to create qoute AZ Assur Solidas on button click", () => {
        spyOn(router, "navigateByUrl");

        const button = fixture.debugElement.nativeElement.querySelector(
          "#az-assur-solidas-button",
        );
        button.click();

        const expectedUrlTree: UrlTree = router.createUrlTree([
          component.pathQuotes.quoteGetquoteSolidas,
        ]);

        // Use jasmine.objectContaining to match the options object
        expect(router.navigateByUrl).toHaveBeenCalledWith(
          expectedUrlTree,
          jasmine.objectContaining({
            skipLocationChange: false,
            replaceUrl: false,
            state: undefined,
          }),
        );
      });
    });

    describe("Assurance Retraite card view testing ", () => {
      it("should have AZ Assur Solidas the correct image source", () => {
        // Find the image element by its id
        const imgElement = fixture.debugElement.query(
          By.css("#az-assur-retraite-img"),
        ).nativeElement;

        // Check the src attribute of the image element
        expect(imgElement.src).toBe(
          "http://localhost:9877/assets/images/product_retraite.png",
        );
      });

      it("should have AZ Assur Solidas the correct text title", () => {
        // Find the image element by its id
        const titleElement = fixture.debugElement.query(
          By.css("#az-assur-retraite-title"),
        ).nativeElement;

        // Check the src attribute of the image element
        expect(titleElement.textContent).toBe("Assurance Retraite");
      });

      it("should display AZ Assur Solidas subtitle  text in French", () => {
        const subtitleElement = fixture.debugElement.query(
          By.css("#az-assur-retraite-subtitle"),
        ).nativeElement;
        expect(subtitleElement.textContent.trim()).toBe(
          "Souriez, restez zen ! Vous êtes assuré de A à Z",
        );
      });

      it("should display AZ Assur Solidas button text in French", () => {
        const subtitleElement = fixture.debugElement.query(
          By.css("#az-assur-retraite-button"),
        ).nativeElement;
        expect(subtitleElement.textContent.trim()).toBe("CRÉER UN DEVIS");
      });

      it("should navigate to create qoute AZ Assur Solidas on button click", () => {
        spyOn(router, "navigateByUrl");

        const button = fixture.debugElement.nativeElement.querySelector(
          "#az-assur-retraite-button",
        );
        button.click();

        const expectedUrlTree: UrlTree = router.createUrlTree([
          component.pathQuotes.quoteGetquoteRetraite,
        ]);

        // Use jasmine.objectContaining to match the options object
        expect(router.navigateByUrl).toHaveBeenCalledWith(
          expectedUrlTree,
          jasmine.objectContaining({
            skipLocationChange: false,
            replaceUrl: false,
            state: undefined,
          }),
        );
      });
    });

    describe("Assurance Individuel Accidentcard view testing ", () => {
      it("should have Assurance Individuel Accident the correct image source", () => {
        // Find the image element by its id
        const imgElement = fixture.debugElement.query(
          By.css("#az-apa-img"),
        ).nativeElement;

        // Check the src attribute of the image element
        expect(imgElement.src).toBe(
          "http://localhost:9877/assets/images/product_apa.png",
        );
      });

      it("should have Assurance Individuel Accident the correct text title", () => {
        // Find the image element by its id
        const titleElement = fixture.debugElement.query(
          By.css("#az-apa-title"),
        ).nativeElement;

        // Check the src attribute of the image element
        expect(titleElement.textContent.trim()).toBe(
          "Assurance Individuel Accident",
        );
      });

      it("should display Assurance Individuel Accident subtitle  text in French", () => {
        const subtitleElement = fixture.debugElement.query(
          By.css("#az-apa-subtitle"),
        ).nativeElement;
        expect(subtitleElement.textContent.trim()).toBe(
          "A vos côtés pour chaque défi routier",
        );
      });

      it("should display Assurance Individuel Accident button text in French", () => {
        const subtitleElement = fixture.debugElement.query(
          By.css("#az-apa-button"),
        ).nativeElement;
        expect(subtitleElement.textContent.trim()).toBe("CRÉER UN DEVIS");
      });

      it("should navigate to create qoute Assurance Individuel Accident on button click", () => {
        spyOn(router, "navigateByUrl");

        const button =
          fixture.debugElement.nativeElement.querySelector("#az-apa-button");
        button.click();

        const expectedUrlTree: UrlTree = router.createUrlTree([
          component.pathQuotes.quoteGetquoteApa,
        ]);

        // Use jasmine.objectContaining to match the options object
        expect(router.navigateByUrl).toHaveBeenCalledWith(
          expectedUrlTree,
          jasmine.objectContaining({
            skipLocationChange: false,
            replaceUrl: false,
            state: undefined,
          }),
        );
      });
    });

    describe("Assurance Auto/ 2 & 3 roues card view testing ", () => {
      it("should have Assurance Auto/ 2 & 3 roues the correct image source", () => {
        // Find the image element by its id
        const imgElement = fixture.debugElement.query(
          By.css("#az-assur-auto-img"),
        ).nativeElement;

        // Check the src attribute of the image element
        expect(imgElement.src).toBe(
          "http://localhost:9877/assets/images/product_auto.png",
        );
      });

      it("should have Assurance Auto/ 2 & 3 roues the correct text title", () => {
        // Find the image element by its id
        const titleElement = fixture.debugElement.query(
          By.css("#az-assur-auto-title"),
        ).nativeElement;

        // Check the src attribute of the image element
        expect(titleElement.textContent.trim()).toBe(
          "Assurance Auto/ 2 & 3 roues",
        );
      });

      it("should display Assurance Auto/ 2 & 3 roues subtitle  text in French", () => {
        const subtitleElement = fixture.debugElement.query(
          By.css("#az-assur-auto-subtitle"),
        ).nativeElement;
        expect(subtitleElement.textContent.trim()).toBe(
          "Nous vous assurons à chaque kilomètre !",
        );
      });

      it("should display Assurance Auto/ 2 & 3 roues button text in French", () => {
        const subtitleElement = fixture.debugElement.query(
          By.css("#az-assur-auto-button"),
        ).nativeElement;
        expect(subtitleElement.textContent.trim()).toBe("CRÉER UN DEVIS");
      });

      it("should navigate to create qoute Assurance Auto/ 2 & 3 roues on button click", () => {
        spyOn(router, "navigateByUrl");

        const button = fixture.debugElement.nativeElement.querySelector(
          "#az-assur-auto-button",
        );
        button.click();

        const expectedUrlTree: UrlTree = router.createUrlTree([
          component.pathQuotes.quoteGetquoteAuto,
        ]);

        // Use jasmine.objectContaining to match the options object
        expect(router.navigateByUrl).toHaveBeenCalledWith(
          expectedUrlTree,
          jasmine.objectContaining({
            skipLocationChange: false,
            replaceUrl: false,
            state: undefined,
          }),
        );
      });
    });

    describe("AZ Assur Protecta card view testing ", () => {
      it("should have AZ Assur Protecta the correct image source", () => {
        // Find the image element by its id
        const imgElement = fixture.debugElement.query(
          By.css("#az-assur-protecta-img"),
        ).nativeElement;

        // Check the src attribute of the image element
        expect(imgElement.src).toBe(
          "http://localhost:9877/assets/images/product_protecta.png",
        );
      });

      it("should have AZ Assurance Protecta the correct text title", () => {
        // Find the image element by its id
        const titleElement = fixture.debugElement.query(
          By.css("#az-assur-protecta-title"),
        ).nativeElement;

        // Check the src attribute of the image element
        expect(titleElement.textContent.trim()).toBe("Prévoyance Décès");
      });

      it("should display AZ Assurance protecta subtitle  text in French", () => {
        const subtitleElement = fixture.debugElement.query(
          By.css("#az-assur-protecta-subtitle"),
        ).nativeElement;
        expect(subtitleElement.textContent.trim()).toBe(
          "Anticiper et vivre en paix",
        );
      });

      it("should display AZ Assurance Auto button text in French", () => {
        const subtitleElement = fixture.debugElement.query(
          By.css("#az-assur-protecta-button"),
        ).nativeElement;
        expect(subtitleElement.textContent.trim()).toBe("CRÉER UN DEVIS");
      });

      it("should navigate to create qoute AZ Assurance protecta on button click", () => {
        spyOn(router, "navigateByUrl");

        const button = fixture.debugElement.nativeElement.querySelector(
          "#az-assur-protecta-button",
        );
        button.click();

        const expectedUrlTree: UrlTree = router.createUrlTree([
          component.pathQuotes.quoteGetquoteProtecta,
        ]);

        // Use jasmine.objectContaining to match the options object
        expect(router.navigateByUrl).toHaveBeenCalledWith(
          expectedUrlTree,
          jasmine.objectContaining({
            skipLocationChange: false,
            replaceUrl: false,
            state: undefined,
          }),
        );
      });
    });

    describe("AZ Assurance Vayage card view testing ", () => {
      it("should have AZ Assurance Vayage the correct image source", () => {
        // Find the image element by its id
        const imgElement = fixture.debugElement.query(
          By.css("#az-assur-voyage-img"),
        ).nativeElement;

        // Check the src attribute of the image element
        expect(imgElement.src).toBe(
          "http://localhost:9877/assets/images/az-voyage-image.png",
        );
        expect(imgElement.getAttribute("width")).toBe("100%");
        expect(imgElement.getAttribute("height")).toBe("110");
        expect(imgElement.style.padding).toBe("1px");
      });

      it("should have AZ Assurance Vayage the correct text title", () => {
        // Find the image element by its id
        const titleElement = fixture.debugElement.query(
          By.css("#az-assur-voyage-title"),
        ).nativeElement;

        // Check the src attribute of the image element
        expect(titleElement.textContent.trim()).toBe("Assurance Voyage");
      });

      it("should display AZ Assurance Vayage subtitle  text in French", () => {
        const subtitleElement = fixture.debugElement.query(
          By.css("#az-assur-voyage-subtitle"),
        ).nativeElement;
        expect(subtitleElement.textContent.trim()).toBe(
          "Voyagez , rassuré SanlamAllianz s'occupe de tout",
        );
      });

      it("should display AZ Assurance Vayage button text in French", () => {
        const subtitleElement = fixture.debugElement.query(
          By.css("#az-assur-voyage-button"),
        ).nativeElement;
        expect(subtitleElement.textContent.trim()).toBe("CRÉER UN DEVIS");
      });

      it("should navigate to create qoute AZ Assurance Vayage on button click", () => {
        spyOn(router, "navigateByUrl");

        const button = fixture.debugElement.nativeElement.querySelector(
          "#az-assur-voyage-button",
        );
        button.click();

        const expectedUrlTree: UrlTree = router.createUrlTree([
          component.pathQuotes.quoteGetQuoteVoyage,
        ]);

        // Use jasmine.objectContaining to match the options object
        expect(router.navigateByUrl).toHaveBeenCalledWith(
          expectedUrlTree,
          jasmine.objectContaining({
            skipLocationChange: false,
            replaceUrl: false,
            state: undefined,
          }),
        );
      });
    });

    describe("AZ Multirisque Habitation card view testing ", () => {
      it("should have Multirisque Habitation the correct image source", () => {
        // Find the image element by its id
        const imgElement = fixture.debugElement.query(
          By.css("#assurance-mrh-img"),
        ).nativeElement;

        // Check the src attribute of the image element
        expect(imgElement.src).toBe(
          "http://localhost:9877/assets/images/assurance-mrh-image002.jpg",
        );

        expect(imgElement.getAttribute("width")).toBe("100%");
        expect(imgElement.getAttribute("height")).toBe("110");
        expect(imgElement.style.padding).toBe("1px");
      });

      it("should have Multirisque Habitationthe correct text title", () => {
        // Find the image element by its id
        const titleElement = fixture.debugElement.query(
          By.css("#assurance-mrh-title"),
        ).nativeElement;

        // Check the src attribute of the image element
        expect(titleElement.textContent.trim()).toBe("Multirisque Habitation");
      });

      it("should display Multirisque Habitation subtitle  text in French", () => {
        const subtitleElement = fixture.debugElement.query(
          By.css("#assurance-mrh-subtitle"),
        ).nativeElement;
        expect(subtitleElement.textContent.trim()).toBe(
          "Sécurisez votre maison et vos biens",
        );
      });

      it("should display Multirisque Habitation button text in French", () => {
        const subtitleElement = fixture.debugElement.query(
          By.css("#assurance-mrh-button"),
        ).nativeElement;
        expect(subtitleElement.textContent.trim()).toBe("CRÉER UN DEVIS");
      });

      it("should navigate to create qoute Multirisque Habitation  on button click", () => {
        spyOn(router, "navigateByUrl");

        const button = fixture.debugElement.nativeElement.querySelector(
          "#assurance-mrh-button",
        );
        button.click();

        const expectedUrlTree: UrlTree = router.createUrlTree([
          component.pathQuotes.quoteGetQuoteMrh,
        ]);

        // Use jasmine.objectContaining to match the options object
        expect(router.navigateByUrl).toHaveBeenCalledWith(
          expectedUrlTree,
          jasmine.objectContaining({
            skipLocationChange: false,
            replaceUrl: false,
            state: undefined,
          }),
        );
      });
    });

    describe("Molo Molo insurance card view testing ", () => {
      it("should have Molo Molo insurance the correct image source", () => {
        // Find the image element by its id
        const imgElement = fixture.debugElement.query(
          By.css("#assurance-molo-molo-img"),
        ).nativeElement;

        // Check the src attribute of the image element
        expect(imgElement.src).toBe(
          "http://localhost:9877/assets/images/molo-molo/img-molo-molo@3x.png",
        );

        expect(imgElement.getAttribute("width")).toBe("100%");
        expect(imgElement.getAttribute("height")).toBe("145");
        expect(imgElement.style.padding).toBe("1px");
      });

      it("should have Molo Molo insurance correct text title", () => {
        // Find the image element by its id
        const titleElement = fixture.debugElement.query(
          By.css("#assurance-molo-molo-title"),
        ).nativeElement;

        // Check the src attribute of the image element
        expect(titleElement.textContent.trim()).toBe("Molo Molo");
      });

      it("should display Molo Molo insurance subtitle  text in French", () => {
        const subtitleElement = fixture.debugElement.query(
          By.css("#assurance-molo-molo-subtitle"),
        ).nativeElement;
        expect(subtitleElement.textContent.trim()).toBe(
          "Parce que tout le monde mérite une protection, sans exception",
        );
      });

      it("should display Molo Molo insurance button text in French", () => {
        const subtitleElement = fixture.debugElement.query(
          By.css("#assurance-molo-molo-button"),
        ).nativeElement;
        expect(subtitleElement.textContent.trim()).toBe("CRÉER UN DEVIS");
      });

      it("should navigate to create qoute Molo Molo insurance on button click", () => {
        spyOn(router, "navigateByUrl");

        const button = fixture.debugElement.nativeElement.querySelector(
          "#assurance-molo-molo-button",
        );
        button.click();

        const expectedUrlTree: UrlTree = router.createUrlTree([
          component.pathQuotes.quoteGetQuoteMoloMolo,
        ]);

        // Use jasmine.objectContaining to match the options object
        expect(router.navigateByUrl).toHaveBeenCalledWith(
          expectedUrlTree,
          jasmine.objectContaining({
            skipLocationChange: false,
            replaceUrl: false,
            state: undefined,
          }),
        );
      });
    });
  });
});
