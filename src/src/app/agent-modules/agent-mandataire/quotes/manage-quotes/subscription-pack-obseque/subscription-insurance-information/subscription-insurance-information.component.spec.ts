import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SubscriptionInsuranceInformationComponent } from "./subscription-insurance-information.component";

describe("SubscriptionInsuranceInformationComponent", () => {
  let component: SubscriptionInsuranceInformationComponent;
  let fixture: ComponentFixture<SubscriptionInsuranceInformationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubscriptionInsuranceInformationComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(
      SubscriptionInsuranceInformationComponent,
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
