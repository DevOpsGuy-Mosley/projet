import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteProtectaSubscriptionComponent } from "./quote-getquote-protecta-subscription.component";

describe("QuoteGetquoteProtectaSubscriptionComponent", () => {
  let component: QuoteGetquoteProtectaSubscriptionComponent;
  let fixture: ComponentFixture<QuoteGetquoteProtectaSubscriptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteProtectaSubscriptionComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      QuoteGetquoteProtectaSubscriptionComponent
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
