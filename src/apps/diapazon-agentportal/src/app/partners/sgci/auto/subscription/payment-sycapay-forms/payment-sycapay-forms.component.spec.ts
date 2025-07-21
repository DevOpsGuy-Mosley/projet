import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PaymentSycapayFormsComponent } from "./payment-sycapay-forms.component";

describe("PaymentSycapayFormsComponent", () => {
  let component: PaymentSycapayFormsComponent;
  let fixture: ComponentFixture<PaymentSycapayFormsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaymentSycapayFormsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PaymentSycapayFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
