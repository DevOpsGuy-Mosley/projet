import { ComponentFixture, TestBed } from "@angular/core/testing";

import { MobilePaymentMethodViewsComponent } from "./mobile-payment-method-views.component";

describe("MobilePaymentMethodViewsComponent", () => {
  let component: MobilePaymentMethodViewsComponent;
  let fixture: ComponentFixture<MobilePaymentMethodViewsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MobilePaymentMethodViewsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MobilePaymentMethodViewsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
