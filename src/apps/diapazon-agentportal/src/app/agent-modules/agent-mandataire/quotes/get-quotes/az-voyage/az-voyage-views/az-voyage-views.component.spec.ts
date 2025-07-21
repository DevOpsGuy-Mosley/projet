import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AzVoyageViewsComponent } from "./az-voyage-views.component";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
  TranslateService,
} from "@ngx-translate/core";
import { By } from "@angular/platform-browser";

describe("AzVoyageViewsComponent", () => {
  let component: AzVoyageViewsComponent;
  let fixture: ComponentFixture<AzVoyageViewsComponent>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AzVoyageViewsComponent],
      imports: [
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader, // Fake loader for testing
          },
        }),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AzVoyageViewsComponent);
    component = fixture.componentInstance;
    translateService = TestBed.inject(TranslateService);

    // Set the translation manually if using the TranslateFakeLoader
    translateService.setTranslation("fr", {
      "quote-getquote-voyage": "AZ Assurance Voyage",
      departure_date: "Date de depart",
      save: "Valider",
    });
    translateService.use("fr");

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  describe("views text", () => {
    it("should render translated title ", () => {
      const labelElement = fixture.debugElement.query(By.css("h4[id=title]"));
      expect(labelElement.nativeElement.textContent.trim()).toBe(
        "AZ Assurance Voyage",
      );
    });
    it("should render departure date title ", () => {
      const labelElement = fixture.debugElement.query(
        By.css("span[id=departure-date-title]"),
      );
      expect(labelElement.nativeElement.textContent.trim()).toBe(
        "Date de depart:",
      );
    });

    it("should render departure date title ", () => {
      const labelElement = fixture.debugElement.query(
        By.css("span[id=departure-date-value]"),
      );
      expect(labelElement.nativeElement.textContent.trim()).toBe("09/08/2024");
    });
  });

  describe("buttons test", () => {
    it("should display the previous button", () => {
      const previousButton = fixture.debugElement.query(
        By.css("#previousbtnview"),
      ).nativeElement;

      // Check if the button text is translated correctly
      expect(previousButton.textContent.trim()).toBe("previs"); // Assuming translation is done

      // Simulate a click event
      previousButton.click();
      fixture.detectChanges();
    });

    it("should display the next button", () => {
      const nextButton = fixture.debugElement.query(
        By.css("#savebtn"),
      ).nativeElement;

      // Check if the button text is translated correctly
      expect(nextButton.textContent.trim()).toBe("Valider"); // Assuming translation is done

      // Simulate a click event
      nextButton.click();
      fixture.detectChanges();
    });
  });
});
