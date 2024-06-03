import { ComponentFixture, TestBed } from "@angular/core/testing";

import { DlgCommonPaymentStatusComponent } from "./dlg-common-payment-status.component";
import { MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA, MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QuoteBuyServiceService } from "../../../services/quote-buy-service.service";
import { RouterTestingModule } from "@angular/router/testing";
import { HttpClientTestingModule } from "@angular/common/http/testing";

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
      imports: [
        RouterTestingModule,
        HttpClientTestingModule,
        ...TRANSLATE_MODULES,
      ],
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
