import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ProductBrochureComponent } from "./product-brochure.component";

import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { BrochureShareServiceService } from "&app/agent-modules/services/brochure-share-service.service";
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule,
} from "@angular/material/dialog";
import { MatCardModule } from "@angular/material/card";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";
import { ToastModule } from "primeng/toast";
import { By } from "@angular/platform-browser";
import { TranslateService } from "@ngx-translate/core";
import { provideRouter } from "@angular/router";
import { NO_ERRORS_SCHEMA } from "@angular/core";

describe("ProductBrochureComponent", () => {
  let component: ProductBrochureComponent;
  let fixture: ComponentFixture<ProductBrochureComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductBrochureComponent],
      providers: [
        BrochureShareServiceService,
        DialogService,
        provideRouter([]),
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [
        MatCardModule,
        MatDialogModule,
        HttpClientTestingModule,
        ToastModule,
        ...TRANSLATE_MODULES,
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBrochureComponent);
    component = fixture.componentInstance;
    translateService = TestBed.inject(TranslateService);

    translateService.setTranslation("fr", {
      etudes_subtitle: "Préserver leur avenir maintenant",
      view_prod: "CONSULTER",
      share: "PARTAGER",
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

    translateService.use("fr");

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  describe("Assurance Etudes card view testing ", () => {
    it("should have az etude the correct image source", () => {
      // Find the image element by its id
      const imgElement = fixture.debugElement.query(
        By.css("#product-edutes-image"),
      ).nativeElement;

      // Check the src attribute of the image element
      expect(imgElement.src).toBe(
        "http://localhost:9877/assets/images/product_edutes.png",
      );
    });

    it("should have az etude the correct text title", () => {
      // Find the image element by its id
      const titleElement = fixture.debugElement.query(
        By.css("#assurance-etude-title"),
      ).nativeElement;

      // Check the src attribute of the image element
      expect(titleElement.textContent).toBe("Assurance Etudes");
    });

    it("should display az etude subtitle  text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-etude-subtile-title"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe(
        "Préserver leur avenir maintenant",
      );
    });

    it("should display assurance etude view button text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-etude-view-button"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe("CONSULTER");
    });
    it("should display assurance etude view button text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-etude-share-button"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe("PARTAGER");
    });
  });

  describe("Assurance Solidas card view testing ", () => {
    it("should have az etude the correct image source", () => {
      // Find the image element by its id
      const imgElement = fixture.debugElement.query(
        By.css("#product-solidas-image"),
      ).nativeElement;

      // Check the src attribute of the image element
      expect(imgElement.src).toBe(
        "http://localhost:9877/assets/images/product_solidas.png",
      );
    });

    it("should have az etude the correct text title", () => {
      // Find the image element by its id
      const titleElement = fixture.debugElement.query(
        By.css("#assurance-solidas-title"),
      ).nativeElement;

      // Check the src attribute of the image element
      expect(titleElement.textContent).toBe("Assurance Obsèques Solidas");
    });

    it("should display az solidas subtitle  text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-solidas-subtile-title"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe(
        "Anticipez les frais funéraires dès aujourd'hui",
      );
    });

    it("should display assurance solidas view button text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-solidas-view-button"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe("CONSULTER");
    });
    it("should display assurance solidas view button text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-solidas-share-button"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe("PARTAGER");
    });
  });

  describe("Assurance retraite  card view testing ", () => {
    it("should have az etude the correct image source", () => {
      // Find the image element by its id
      const imgElement = fixture.debugElement.query(
        By.css("#product-retraite-image"),
      ).nativeElement;

      // Check the src attribute of the image element
      expect(imgElement.src).toBe(
        "http://localhost:9877/assets/images/product_retraite.png",
      );
    });

    it("should have az etude the correct text title", () => {
      // Find the image element by its id
      const titleElement = fixture.debugElement.query(
        By.css("#assurance-retraite-title"),
      ).nativeElement;

      // Check the src attribute of the image element
      expect(titleElement.textContent).toBe("Assurance Retraite");
    });

    it("should display Assurance Retraite subtitle  text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-retraite-subtile-title"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe(
        "Souriez, restez zen ! Vous êtes assuré de A à Z",
      );
    });

    it("should display assurance retraite view button text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-retraite-view-button"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe("CONSULTER");
    });
    it("should display assurance retraite view button text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-retraite-share-button"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe("PARTAGER");
    });
  });

  describe("Assurance Individuel Accident card view testing ", () => {
    it("should have az etude the correct image source", () => {
      // Find the image element by its id
      const imgElement = fixture.debugElement.query(
        By.css("#product-apa-image"),
      ).nativeElement;

      // Check the src attribute of the image element
      expect(imgElement.src).toBe(
        "http://localhost:9877/assets/images/product_apa.png",
      );
    });

    it("should have az etude the correct text title", () => {
      // Find the image element by its id
      const titleElement = fixture.debugElement.query(
        By.css("#assurance-apa-title"),
      ).nativeElement;

      // Check the src attribute of the image element
      expect(titleElement.textContent.trim()).toBe(
        "Assurance Individuel Accident",
      );
    });

    it("should display Assurance Individuel Accident subtitle  text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-apa-subtile-title"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe(
        "A vos côtés pour chaque défi routier",
      );
    });

    it("should displayAssurance Individuel Accident view button text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-apa-view-button"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe("CONSULTER");
    });
    it("should display Assurance Individuel Accident button text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-apa-share-button"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe("PARTAGER");
    });
  });

  describe("Assurance Prévoyance Décès card view testing ", () => {
    it("should have Prévoyance Décès the correct image source", () => {
      // Find the image element by its id
      const imgElement = fixture.debugElement.query(
        By.css("#product-protecta-image"),
      ).nativeElement;

      // Check the src attribute of the image element
      expect(imgElement.src).toBe(
        "http://localhost:9877/assets/images/product_protecta.png",
      );
    });

    it("should have Prévoyance Décès  the correct text title", () => {
      // Find the image element by its id
      const titleElement = fixture.debugElement.query(
        By.css("#assurance-protecta-title"),
      ).nativeElement;

      // Check the src attribute of the image element
      expect(titleElement.textContent.trim()).toBe("Prévoyance Décès");
    });

    it("should display Prévoyance Décès subtitle  text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-protecta-subtile-title"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe(
        "Anticiper et vivre en paix",
      );
    });

    it("should displayAssurance Prévoyance Décès  view button text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-protecta-view-button"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe("CONSULTER");
    });
    it("should display Assurance Prévoyance Décès  button text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-protecta-share-button"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe("PARTAGER");
    });
  });

  describe("Assurance Individuel Accident card view testing ", () => {
    it("should have Assurance Auto/ 2 & 3 roues the correct image source", () => {
      // Find the image element by its id
      const imgElement = fixture.debugElement.query(
        By.css("#product-auto-image"),
      ).nativeElement;

      // Check the src attribute of the image element
      expect(imgElement.src).toBe(
        "http://localhost:9877/assets/images/product_auto.png",
      );
    });

    it("should have Assurance Auto/ 2 & 3 roues the correct text title", () => {
      // Find the image element by its id
      const titleElement = fixture.debugElement.query(
        By.css("#assurance-auto-title"),
      ).nativeElement;

      // Check the src attribute of the image element
      expect(titleElement.textContent.trim()).toBe(
        "Assurance Auto/ 2 & 3 roues",
      );
    });

    it("should display Assurance Auto/ 2 & 3 roues subtitle  text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-auto-subtile-title"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe(
        "Nous vous assurons à chaque kilomètre !",
      );
    });

    it("should display Assurance Assurance Auto/ 2 & 3 roues  view button text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-auto-view-button"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe("CONSULTER");
    });
    it("should display Assurance Assurance Auto/ 2 & 3 roues  button text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-auto-share-button"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe("PARTAGER");
    });
  });

  describe("Assurance travel insurance card view testing ", () => {
    it("should have travel insurance the correct image source", () => {
      // Find the image element by its id
      const imgElement = fixture.debugElement.query(
        By.css("#product-voyage-image"),
      ).nativeElement;

      // Check the src attribute of the image element
      expect(imgElement.src).toBe(
        "http://localhost:9877/assets/images/az-voyage-image.png",
      );
    });

    it("should have travel insurance the correct text title", () => {
      // Find the image element by its id
      const titleElement = fixture.debugElement.query(
        By.css("#assurance-voyage-title"),
      ).nativeElement;

      // Check the src attribute of the image element
      expect(titleElement.textContent.trim()).toBe("Assurance Voyage");
    });

    it("should display travel insurance subtitle  text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-voyage-subtile-title"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe(
        "Voyagez , rassuré SanlamAllianz s'occupe de tout",
      );
    });

    it("should display travel insurance  view button text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-voyage-view-button"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe("CONSULTER");
    });
    it("should display travel insurance button text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-voyage-share-button"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe("PARTAGER");
    });
  });

  describe("Assurance MRH card view testing ", () => {
    it("should have travel insurance the correct image source", () => {
      // Find the image element by its id
      const imgElement = fixture.debugElement.query(
        By.css("#assurance-mrh-img"),
      ).nativeElement;

      // Check the src attribute of the image element
      expect(imgElement.src).toBe(
        "http://localhost:9877/assets/images/assurance-mrh-image002.jpg",
      );
    });

    it("should have travel insurance the correct text title", () => {
      // Find the image element by its id
      const titleElement = fixture.debugElement.query(
        By.css("#assurance-mrh-title"),
      ).nativeElement;

      // Check the src attribute of the image element
      expect(titleElement.textContent.trim()).toBe("Multirisque Habitation");
    });

    it("should display travel insurance subtitle  text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-mrh-subtitle"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe(
        "Sécurisez votre maison et vos biens",
      );
    });

    it("should display travel insurance  view button text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-voyage-view-button"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe("CONSULTER");
    });
    it("should display travel insurance button text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-voyage-share-button"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe("PARTAGER");
    });
  });

  describe("Assurance Molo Molo card view testing ", () => {
    it("should have Molo Molo  insurance the correct image source", () => {
      // Find the image element by its id
      const imgElement = fixture.debugElement.query(
        By.css("#assurance-molo-molo-img"),
      ).nativeElement;

      // Check the src attribute of the image element
      expect(imgElement.src).toBe(
        "http://localhost:9877/assets/images/molo-molo/img-molo-molo@3x.png",
      );
    });

    it("should have Molo Molo  insurance the correct text title", () => {
      // Find the image element by its id
      const titleElement = fixture.debugElement.query(
        By.css("#assurance-molo-molo-title"),
      ).nativeElement;

      // Check the src attribute of the image element
      expect(titleElement.textContent.trim()).toBe("Molo Molo");
    });

    it("should display Molo Molo  insurance subtitle  text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-molo-molo-subtitle"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe(
        "Parce que tout le monde mérite une protection, sans exception",
      );
    });

    it("should display Molo Molo  insurance  view button text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-molo-molo-view-button"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe("CONSULTER");
    });
    it("should display Molo Molo  insurance button text in French", () => {
      const subtitleElement = fixture.debugElement.query(
        By.css("#assurance-molo-molo-share-button"),
      ).nativeElement;
      expect(subtitleElement.textContent.trim()).toBe("PARTAGER");
    });
  });
});
