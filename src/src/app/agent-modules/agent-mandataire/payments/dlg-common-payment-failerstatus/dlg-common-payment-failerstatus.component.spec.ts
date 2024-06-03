import { ComponentFixture, TestBed } from "@angular/core/testing";

import { DlgCommonPaymentFailerstatusComponent } from "./dlg-common-payment-failerstatus.component";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

describe("DlgCommonPaymentFailerstatusComponent", () => {
  let component: DlgCommonPaymentFailerstatusComponent;
  let fixture: ComponentFixture<DlgCommonPaymentFailerstatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DlgCommonPaymentFailerstatusComponent],
      providers: [
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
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
