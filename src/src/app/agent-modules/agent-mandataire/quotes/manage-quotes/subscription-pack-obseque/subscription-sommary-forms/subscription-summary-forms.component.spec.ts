import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SubscriptionSummaryFormsComponent } from "./subscription-summary-forms.component";

describe("SubscriptionSummaryFormsComponent", () => {
  let component: SubscriptionSummaryFormsComponent;
  let fixture: ComponentFixture<SubscriptionSummaryFormsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubscriptionSummaryFormsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SubscriptionSummaryFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
