import { ComponentFixture, TestBed } from "@angular/core/testing";

import { DlgCommonPaymentComponent } from "./dlg-common-payment.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QuoteBuyServiceService } from "../services/quote-buy-service.service";

describe("DlgCommonPaymentComponent", () => {
  let component: DlgCommonPaymentComponent;
  let fixture: ComponentFixture<DlgCommonPaymentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DlgCommonPaymentComponent],
      providers: [QuoteBuyServiceService],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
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
