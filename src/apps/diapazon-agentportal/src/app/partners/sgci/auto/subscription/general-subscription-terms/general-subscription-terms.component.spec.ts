import { ComponentFixture, TestBed } from "@angular/core/testing";

import { GeneralSubscriptionTermsComponent } from "./general-subscription-terms.component";

describe("GeneralSubscriptionTermsComponent", () => {
  let component: GeneralSubscriptionTermsComponent;
  let fixture: ComponentFixture<GeneralSubscriptionTermsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GeneralSubscriptionTermsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(GeneralSubscriptionTermsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
