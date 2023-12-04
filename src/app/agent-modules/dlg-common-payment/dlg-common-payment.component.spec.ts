import { ComponentFixture, TestBed } from "@angular/core/testing";

import { DlgCommonPaymentComponent } from "./dlg-common-payment.component";

describe("DlgCommonPaymentComponent", () => {
  let component: DlgCommonPaymentComponent;
  let fixture: ComponentFixture<DlgCommonPaymentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DlgCommonPaymentComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DlgCommonPaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
