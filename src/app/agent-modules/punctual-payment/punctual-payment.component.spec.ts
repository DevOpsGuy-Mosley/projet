import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PunctualPaymentComponent } from "./punctual-payment.component";

describe("PunctualPaymentComponent", () => {
  let component: PunctualPaymentComponent;
  let fixture: ComponentFixture<PunctualPaymentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PunctualPaymentComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PunctualPaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
