import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PaymentBymoovProcessComponent } from "./payment-bymoov-process.component";

describe("PaymentBymoovProcessComponent", () => {
  let component: PaymentBymoovProcessComponent;
  let fixture: ComponentFixture<PaymentBymoovProcessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PaymentBymoovProcessComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentBymoovProcessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
