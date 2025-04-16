import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PaymentSycapayPageComponent } from "./payment-sycapay-page.component";

describe("PaymentSycapayPageComponent", () => {
  let component: PaymentSycapayPageComponent;
  let fixture: ComponentFixture<PaymentSycapayPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaymentSycapayPageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PaymentSycapayPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
