import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PaymentByMtnProcessComponent } from "./payment-by-mtn-process.component";

describe("PaymentByMtnProcessComponent", () => {
  let component: PaymentByMtnProcessComponent;
  let fixture: ComponentFixture<PaymentByMtnProcessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PaymentByMtnProcessComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentByMtnProcessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
