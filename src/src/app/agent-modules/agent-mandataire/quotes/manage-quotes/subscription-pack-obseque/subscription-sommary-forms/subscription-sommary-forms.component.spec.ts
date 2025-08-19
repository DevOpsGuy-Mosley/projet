import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SubscriptionSommaryFormsComponent } from "./subscription-sommary-forms.component";

describe("SubscriptionSommaryFormsComponent", () => {
  let component: SubscriptionSommaryFormsComponent;
  let fixture: ComponentFixture<SubscriptionSommaryFormsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubscriptionSommaryFormsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SubscriptionSommaryFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
