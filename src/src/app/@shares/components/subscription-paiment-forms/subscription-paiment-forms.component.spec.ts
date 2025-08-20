import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SubscriptionPaimentFormsComponent } from "./subscription-paiment-forms.component";

describe("SubscriptionPaimentFormsComponent", () => {
  let component: SubscriptionPaimentFormsComponent;
  let fixture: ComponentFixture<SubscriptionPaimentFormsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubscriptionPaimentFormsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SubscriptionPaimentFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
