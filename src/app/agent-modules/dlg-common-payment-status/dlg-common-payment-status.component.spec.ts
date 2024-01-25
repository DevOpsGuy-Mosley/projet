import { ComponentFixture, TestBed } from "@angular/core/testing";

import { DlgCommonPaymentStatusComponent } from "./dlg-common-payment-status.component";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QuoteBuyServiceService } from "../services/quote-buy-service.service";

describe("DlgCommonPaymentStatusComponent", () => {
  let component: DlgCommonPaymentStatusComponent;
  let fixture: ComponentFixture<DlgCommonPaymentStatusComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DlgCommonPaymentStatusComponent],
      providers: [
        QuoteBuyServiceService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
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
