import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PaymentBywaveProcessComponent } from "./payment-bywave-process.component";

describe("PaymentBywaveProcessComponent", () => {
  let component: PaymentBywaveProcessComponent;
  let fixture: ComponentFixture<PaymentBywaveProcessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PaymentBywaveProcessComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentBywaveProcessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
