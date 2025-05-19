import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SubscriptionMoloMoloComponent } from "./subscription-molo-molo.component";

describe("SubscriptionMoloMoloComponent", () => {
  let component: SubscriptionMoloMoloComponent;
  let fixture: ComponentFixture<SubscriptionMoloMoloComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubscriptionMoloMoloComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SubscriptionMoloMoloComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
