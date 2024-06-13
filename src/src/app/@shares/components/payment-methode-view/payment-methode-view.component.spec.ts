import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PaymentMethodeViewComponent } from "./payment-methode-view.component";

describe("PaymentMethodeViewComponent", () => {
  let component: PaymentMethodeViewComponent;
  let fixture: ComponentFixture<PaymentMethodeViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PaymentMethodeViewComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentMethodeViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
