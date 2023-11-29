import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteRetraiteSubscriptionComponent } from "./quote-getquote-retraite-subscription.component";

describe("QuoteGetquoteRetraiteSubscriptionComponent", () => {
  let component: QuoteGetquoteRetraiteSubscriptionComponent;
  let fixture: ComponentFixture<QuoteGetquoteRetraiteSubscriptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteRetraiteSubscriptionComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      QuoteGetquoteRetraiteSubscriptionComponent
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
