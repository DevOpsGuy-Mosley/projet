import { ComponentFixture, TestBed } from "@angular/core/testing";

import { DlgCommonPaymentFailerstatusComponent } from "./dlg-common-payment-failerstatus.component";

describe("DlgCommonPaymentFailerstatusComponent", () => {
  let component: DlgCommonPaymentFailerstatusComponent;
  let fixture: ComponentFixture<DlgCommonPaymentFailerstatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DlgCommonPaymentFailerstatusComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DlgCommonPaymentFailerstatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
