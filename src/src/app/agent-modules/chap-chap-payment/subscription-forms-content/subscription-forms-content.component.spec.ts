import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SubscriptionFormsContentComponent } from "./subscription-forms-content/subscription-forms-content.component";

describe("SubscriptionFormsContentComponent", () => {
  let component: SubscriptionFormsContentComponent;
  let fixture: ComponentFixture<SubscriptionFormsContentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SubscriptionFormsContentComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SubscriptionFormsContentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
