import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PaymentByOrangeProcessComponent } from "./payment-by-orange-process.component";

describe("PaymentByOrangeProcessComponent", () => {
  let component: PaymentByOrangeProcessComponent;
  let fixture: ComponentFixture<PaymentByOrangeProcessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PaymentByOrangeProcessComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentByOrangeProcessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
