import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SubscriptionPackObsequeComponent } from "./subscription-pack-obseque.component";

describe("SubscriptionPackObsequeComponent", () => {
  let component: SubscriptionPackObsequeComponent;
  let fixture: ComponentFixture<SubscriptionPackObsequeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubscriptionPackObsequeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SubscriptionPackObsequeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
