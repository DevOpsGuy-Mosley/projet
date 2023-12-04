import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteSolidasSubscriptionComponent } from "./quote-getquote-solidas-subscription.component";

describe("QuoteGetquoteSolidasSubscriptionComponent", () => {
  let component: QuoteGetquoteSolidasSubscriptionComponent;
  let fixture: ComponentFixture<QuoteGetquoteSolidasSubscriptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteSolidasSubscriptionComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      QuoteGetquoteSolidasSubscriptionComponent
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
