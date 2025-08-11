import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ProductBrochureViewMoloMoloComponent } from "./product-brochure-view-molo-molo.component";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { MatCardModule } from "@angular/material/card";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatTooltipModule } from "@angular/material/tooltip";
import { MatExpansionModule } from "@angular/material/expansion";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { MatInputModule } from "@angular/material/input";
import { ReactiveFormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { By } from "@angular/platform-browser";
import { provideRouter, Router } from "@angular/router";

describe("ProductBrochureViewMoloMoloComponent", () => {
  let component: ProductBrochureViewMoloMoloComponent;
  let fixture: ComponentFixture<ProductBrochureViewMoloMoloComponent>;
  let translateService: TranslateService;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductBrochureViewMoloMoloComponent],
      imports: [
        BrowserAnimationsModule,
        TranslateModule.forRoot({}),
        MatCardModule,
        MatButtonModule,
        MatIconModule,
        MatTooltipModule,
        MatExpansionModule,
        MatInputModule,
        MatFormFieldModule,
        ReactiveFormsModule,
      ],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductBrochureViewMoloMoloComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);

    translateService = TestBed.inject(TranslateService);

    translateService.setTranslation("fr", {
      what_are_guarantees: "What are the guarantees?",
      molo_molo_guarantees_provided: "Molo Molo guarantees provided",
      first_molo_molo_guarantees: "First Guarantee",
      first_molo_molo_guarantees_description:
        "Description of the first guarantee.",
      second_molo_molo_guarantees: "Second Guarantee",
      second_molo_molo_guarantees_description:
        "Description of the second guarantee.",
      who_can_subscribe_to_molo_molo: "Who can subscribe to Molo Molo?",
      molo_molo_subscription_conditions:
        "Subscription conditions for Molo Molo.",
      how_do_subscribe_molo_molo: "How do I subscribe to Molo Molo?",
      how_do_subscribe_molo_molo_response: "Steps to subscribe to Molo Molo.",
      molo_molo__contract_enrolment_fee_question:
        "What is the contract enrolment fee?",
      molo_molo_contract_enrolment_fee_description:
        "Description of the contract enrolment fee.",
      molo_molo_membership_fee: "Membership Fee",
      get_quote_now: "Get Quote Now",
      molo_molo_header_image_text:
        "Because everyone deserves protection, without exception.",
      assurance_molo_molo_subtile:
        "Molo Molo is an inclusive product that makes insurance accessible to all everyone, especially those on low incomes or excluded from the informal sector. It offers cover against the risks of death or disability disability and guarantees savings for the policyholder. Thanks to simple management via digazoon, this product enables people to enjoy financial security, contributing to greater social inclusion. social inclusion.",
    });

    translateService.use("fr");
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  describe("product brochure molo molo view testing", () => {
    it("should have  Molo Molo  the correct image source", () => {
      const imgElement = fixture.debugElement.query(
        By.css("#product-molo-molo-image"),
      ).nativeElement;
      expect(imgElement.src).toBe(
        "http://localhost:9877/assets/images/molo-molo/img-molo-molo.png",
      );
    });

    it("should have  Molo Molo  the correct text title", () => {
      const titleElement = fixture.debugElement.query(
        By.css("#assurance-molo-molo-title"),
      ).nativeElement;

      expect(titleElement.textContent.trim()).toBe(
        "Because everyone deserves protection, without exception.",
      );
    });

    it("should have  Molo Molo  the correct text subtile", () => {
      const titleElement = fixture.debugElement.query(
        By.css("#assurance-molo-molo-subtile"),
      ).nativeElement;

      expect(titleElement.textContent.trim()).toBe(
        "Molo Molo is an inclusive product that makes insurance accessible to all everyone, especially those on low incomes or excluded from the informal sector. It offers cover against the risks of death or disability disability and guarantees savings for the policyholder. Thanks to simple management via digazoon, this product enables people to enjoy financial security, contributing to greater social inclusion. social inclusion.",
      );
    });

    it("should have  Molo Molo  the correct text what are guarantees", () => {
      const titleElement = fixture.debugElement.query(
        By.css("#what-are-guarantees"),
      ).nativeElement;

      expect(titleElement.textContent.trim()).toBe("What are the guarantees?");
    });

    it("should have  Molo Molo  the correct text molo-molo-guarantees-provided", () => {
      const titleElement = fixture.debugElement.query(
        By.css("#molo-molo-guarantees-provided"),
      ).nativeElement;

      expect(titleElement.textContent.trim()).toBe(
        "Molo Molo guarantees provided",
      );
    });

    it("should have  Molo Molo  the correct text First Guarantee", () => {
      const titleElement = fixture.debugElement.query(
        By.css("#first-molo-molo-guarantees"),
      ).nativeElement;

      expect(titleElement.textContent.trim()).toBe("First Guarantee");
    });

    it("should have  Molo Molo  the correct text Description", () => {
      const titleElement = fixture.debugElement.query(
        By.css("#first-molo-molo-guarantees-description"),
      ).nativeElement;

      expect(titleElement.textContent.trim()).toBe(
        "Description of the first guarantee.",
      );
    });

    it("should have  Molo Molo  the correct text Second Guarantee", () => {
      const titleElement = fixture.debugElement.query(
        By.css("#second-molo-molo-guarantees"),
      ).nativeElement;

      expect(titleElement.textContent.trim()).toBe("Second Guarantee");
    });

    it("should have  Molo Molo  the correct text Who can subscribe to Molo Molo", () => {
      const titleElement = fixture.debugElement.query(
        By.css("#who-can-subscribe-to-molo-molo"),
      ).nativeElement;

      expect(titleElement.textContent.trim()).toBe(
        "Who can subscribe to Molo Molo?",
      );
    });

    it("should have  Molo Molo  the correct text How do I subscribe to Molo Molo", () => {
      const titleElement = fixture.debugElement.query(
        By.css("#how-do-subscribe-molo-molo"),
      ).nativeElement;

      expect(titleElement.textContent.trim()).toBe(
        "How do I subscribe to Molo Molo?",
      );
    });

    it("should have  Molo Molo  the correct text Steps to subscribe to Molo Molo.", () => {
      const titleElement = fixture.debugElement.query(
        By.css("#how-do-subscribe-molo-molo-response"),
      ).nativeElement;

      expect(titleElement.textContent.trim()).toBe(
        "Steps to subscribe to Molo Molo.",
      );
    });

    it("should have  Molo Molo  the correct text What is the contract enrolment fee?", () => {
      const titleElement = fixture.debugElement.query(
        By.css("#molo-molo-contract-enrolment-fee-question"),
      ).nativeElement;

      expect(titleElement.textContent.trim()).toBe(
        "What is the contract enrolment fee?",
      );
    });

    it("should have  Molo Molo  the correct text Description of the contract enrolment fee.", () => {
      const titleElement = fixture.debugElement.query(
        By.css("#molo-molo-contract-enrolment-fee-description"),
      ).nativeElement;

      expect(titleElement.textContent.trim()).toBe(
        "Description of the contract enrolment fee.",
      );
    });

    it("should have  Molo Molo  the correct text Membership Fee", () => {
      const titleElement = fixture.debugElement.query(
        By.css("#molo-molo-membership-fee"),
      ).nativeElement;

      expect(titleElement.textContent.trim()).toBe("Membership Fee");
    });

    it("should have  Molo Molo  the correct text Get Quote Now", () => {
      const titleElement = fixture.debugElement.query(
        By.css("#get-quote-now"),
      ).nativeElement;

      expect(titleElement.textContent.trim()).toBe("Get Quote Now");
    });
  });

  it("should navigate to the correct route on onGetQuote()", () => {
    const navigateSpy = spyOn(router, "navigate"); // Spy on the Router's navigate method
    component.onGetQuoteNow(); // Call the method
    expect(navigateSpy).toHaveBeenCalledWith([
      "/Mandataire/Products/Brochureware/quote-getquote-molo-molo",
    ]);
  });
});
