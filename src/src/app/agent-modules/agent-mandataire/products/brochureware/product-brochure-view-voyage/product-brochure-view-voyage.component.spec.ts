import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ProductBrochureViewVoyageComponent } from "./product-brochure-view-voyage.component";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { By } from "@angular/platform-browser";
import { MatExpansionModule } from "@angular/material/expansion";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { MatFormFieldModule } from "@angular/material/form-field";

describe("ProductBrochureViewVoyageComponent", () => {
  let component: ProductBrochureViewVoyageComponent;
  let fixture: ComponentFixture<ProductBrochureViewVoyageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductBrochureViewVoyageComponent],
      imports: [
        BrowserAnimationsModule,
        MatFormFieldModule,
        MatExpansionModule,
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: TranslateFakeLoader },
        }),
        HttpClientTestingModule,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBrochureViewVoyageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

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
      "travel_insurance_offer_question",
    );
  });

  it("should display who can subscribe question correct text title", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("mat-panel-title[data-testId='who-can-subscribe-question']"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe(
      "who_can_subscribe_question",
    );
  });

  it("should display necessary information question correct text title", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("mat-panel-title[data-testId='necessary-information-question']"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe(
      "necessary_information_question",
    );
  });

  it("should display travel insurance offer text04 correct text title", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("#travel-insurance-offer-text04"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe(
      "travel_insurance_offer_text04",
    );
  });
  it("should display travel insurance offer text03 correct text title", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("#travel-insurance-offer-text03"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe(
      "travel_insurance_offer_text03",
    );
  });
  it("should display travel insurance offer text02 correct text title", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("#travel-insurance-offer-text02"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe(
      "travel_insurance_offer_text02",
    );
  });

  it("should display travel insurance offer text01 correct text title", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("#travel-insurance-offer-text01"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe(
      "travel_insurance_offer_text01",
    );
  });

  it("should display who cansubscribe text correct text title", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("#who-can-subscribe-text"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe("who_can_subscribe_text");
  });

  it("should display travel insurance offer text01 correct text title", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("#necessary-information-text1"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe(
      "necessary_information_text1",
    );
  });

  it("should display travel insurance offer text01 correct text title", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("#necessary-information-text2"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe(
      "necessary_information_text2",
    );
  });

  it("should display travel insurance offer text01 correct text title", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("#necessary-information-text3"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe(
      "necessary_information_text3",
    );
  });

  it("should display travel insurance offer text01 correct text title", () => {
    const subtitleElement = fixture.debugElement.query(
      By.css("#necessary-information-text4"),
    ).nativeElement;
    expect(subtitleElement.textContent.trim()).toBe(
      "necessary_information_text4",
    );
  });
});
