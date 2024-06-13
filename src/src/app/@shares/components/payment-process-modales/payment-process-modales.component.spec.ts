import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PaymentProcessModalesComponent } from "./payment-process-modales.component";

describe("PaymentProcessModalesComponent", () => {
  let component: PaymentProcessModalesComponent;
  let fixture: ComponentFixture<PaymentProcessModalesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PaymentProcessModalesComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentProcessModalesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
