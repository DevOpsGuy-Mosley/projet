import { ComponentFixture, TestBed } from "@angular/core/testing";

import { BridgePaymentComponent } from "./bridge-payment.component";

describe("BridgePaymentComponent", () => {
  let component: BridgePaymentComponent;
  let fixture: ComponentFixture<BridgePaymentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BridgePaymentComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BridgePaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
