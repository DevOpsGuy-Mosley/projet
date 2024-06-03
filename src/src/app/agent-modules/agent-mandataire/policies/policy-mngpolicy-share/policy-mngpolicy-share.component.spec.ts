import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyShareComponent } from "./policy-mngpolicy-share.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { DatePipe } from "@angular/common";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

describe("PolicyMngpolicyShareComponent", () => {
  let component: PolicyMngpolicyShareComponent;
  let fixture: ComponentFixture<PolicyMngpolicyShareComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyShareComponent],
      providers: [
        DatePipe,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyShareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should creater", () => {
    expect(component).toBeTruthy();
  });
});
