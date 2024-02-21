import { ComponentFixture, TestBed } from "@angular/core/testing";

import { DlgCommonPaymentComponent } from "./dlg-common-payment.component";
import { HttpClientTestingModule } from "@angular/common/http/testing";

describe("DlgCommonPaymentComponent", () => {
  let component: DlgCommonPaymentComponent;
  let fixture: ComponentFixture<DlgCommonPaymentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DlgCommonPaymentComponent],
      imports: [HttpClientTestingModule],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DlgCommonPaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    window.onbeforeunload = jasmine.createSpy();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
