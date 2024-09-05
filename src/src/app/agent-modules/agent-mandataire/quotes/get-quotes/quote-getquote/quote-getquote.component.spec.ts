import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteComponent } from "./quote-getquote.component";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatCardModule } from "@angular/material/card";
import { HttpClientTestingModule } from "@angular/common/http/testing";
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
        MatFormFieldModule,
        MatCardModule,
        MatInputModule,
        RouterTestingModule,
        HttpClientTestingModule,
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
        expect(titleElement.textContent).toBe("AZ Assur Etudes");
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

    describe("AZ Assur Solidas card view testing ", () => {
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

      it("should have AZ Assur Solidas the correct text title", () => {
        // Find the image element by its id
        const titleElement = fixture.debugElement.query(
          By.css("#az-assur-solidas-title"),
        ).nativeElement;

        // Check the src attribute of the image element
        expect(titleElement.textContent).toBe("AZ Assur Solidas");
      });

      it("should display AZ Assur Solidas subtitle  text in French", () => {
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

    describe("AZ Assur Retraite card view testing ", () => {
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
        expect(titleElement.textContent).toBe("AZ Assur Retraite");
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

    describe("AZ APA card view testing ", () => {
      it("should have AZ APA the correct image source", () => {
        // Find the image element by its id
        const imgElement = fixture.debugElement.query(
          By.css("#az-apa-img"),
        ).nativeElement;

        // Check the src attribute of the image element
        expect(imgElement.src).toBe(
          "http://localhost:9877/assets/images/product_apa.png",
        );
      });

      it("should have AZ APA the correct text title", () => {
        // Find the image element by its id
        const titleElement = fixture.debugElement.query(
          By.css("#az-apa-title"),
        ).nativeElement;

        // Check the src attribute of the image element
        expect(titleElement.textContent.trim()).toBe("AZ APA");
      });

      it("should display AZ APA subtitle  text in French", () => {
        const subtitleElement = fixture.debugElement.query(
          By.css("#az-apa-subtitle"),
        ).nativeElement;
        expect(subtitleElement.textContent.trim()).toBe(
          "A vos côtés pour chaque défi routier",
        );
      });

      it("should display AZ APA button text in French", () => {
        const subtitleElement = fixture.debugElement.query(
          By.css("#az-apa-button"),
        ).nativeElement;
        expect(subtitleElement.textContent.trim()).toBe("CRÉER UN DEVIS");
      });

      it("should navigate to create qoute AZ APA on button click", () => {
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

    describe("AZ Assurance Auto card view testing ", () => {
      it("should have AZ Assurance Auto the correct image source", () => {
        // Find the image element by its id
        const imgElement = fixture.debugElement.query(
          By.css("#az-assur-auto-img"),
        ).nativeElement;

        // Check the src attribute of the image element
        expect(imgElement.src).toBe(
          "http://localhost:9877/assets/images/product_auto.png",
        );
      });

      it("should have AZ Assurance Auto the correct text title", () => {
        // Find the image element by its id
        const titleElement = fixture.debugElement.query(
          By.css("#az-assur-auto-title"),
        ).nativeElement;

        // Check the src attribute of the image element
        expect(titleElement.textContent.trim()).toBe("AZ Assurance Auto");
      });

      it("should display AZ Assurance Auto subtitle  text in French", () => {
        const subtitleElement = fixture.debugElement.query(
          By.css("#az-assur-auto-subtitle"),
        ).nativeElement;
        expect(subtitleElement.textContent.trim()).toBe(
          "Nous vous assurons à chaque kilomètre !",
        );
      });

      it("should display AZ Assurance Auto button text in French", () => {
        const subtitleElement = fixture.debugElement.query(
          By.css("#az-assur-auto-button"),
        ).nativeElement;
        expect(subtitleElement.textContent.trim()).toBe("CRÉER UN DEVIS");
      });

      it("should navigate to create qoute AZ Assurance Auto on button click", () => {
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
        expect(titleElement.textContent.trim()).toBe("AZ Assur Protecta");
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
      });

      it("should have AZ Assurance Protecta the correct text title", () => {
        // Find the image element by its id
        const titleElement = fixture.debugElement.query(
          By.css("#az-assur-voyage-title"),
        ).nativeElement;

        // Check the src attribute of the image element
        expect(titleElement.textContent.trim()).toBe("AZ Assurance Vayage");
      });

      it("should display AZ Assurance protecta subtitle  text in French", () => {
        const subtitleElement = fixture.debugElement.query(
          By.css("#az-assur-voyage-subtitle"),
        ).nativeElement;
        expect(subtitleElement.textContent.trim()).toBe(
          "Voyagez , rassuré SanlamAllianz s'occupe de tout",
        );
      });

      it("should display AZ Assurance voyage button text in French", () => {
        const subtitleElement = fixture.debugElement.query(
          By.css("#az-assur-voyage-button"),
        ).nativeElement;
        expect(subtitleElement.textContent.trim()).toBe("CRÉER UN DEVIS");
      });

      it("should navigate to create qoute AZ Assurance protecta on button click", () => {
        spyOn(router, "navigateByUrl");

        const button = fixture.debugElement.nativeElement.querySelector(
          "#az-assur-voyage-button",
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
  });
});
