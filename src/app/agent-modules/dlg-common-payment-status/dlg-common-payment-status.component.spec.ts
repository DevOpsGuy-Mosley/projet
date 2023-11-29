import { ComponentFixture, TestBed } from "@angular/core/testing";

import { DlgCommonPaymentStatusComponent } from "./dlg-common-payment-status.component";

describe("DlgCommonPaymentStatusComponent", () => {
  let component: DlgCommonPaymentStatusComponent;
  let fixture: ComponentFixture<DlgCommonPaymentStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DlgCommonPaymentStatusComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DlgCommonPaymentStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
