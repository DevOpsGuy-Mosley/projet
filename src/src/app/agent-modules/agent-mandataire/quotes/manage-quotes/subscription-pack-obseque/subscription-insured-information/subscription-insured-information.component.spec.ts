import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SubscriptionInsuredInformationComponent } from "./subscription-insured-information.component";

describe("SubscriptionInsuredInformationComponent", () => {
  let component: SubscriptionInsuredInformationComponent;
  let fixture: ComponentFixture<SubscriptionInsuredInformationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubscriptionInsuredInformationComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SubscriptionInsuredInformationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
