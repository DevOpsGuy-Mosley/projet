import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ClaimMngclaimInitactiveAccdntComponent } from "./claim-mngclaim-initactive-accdnt.component";
import { MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA, MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("ClaimMngclaimInitactiveAccdntComponent", () => {
  let component: ClaimMngclaimInitactiveAccdntComponent;
  let fixture: ComponentFixture<ClaimMngclaimInitactiveAccdntComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ClaimMngclaimInitactiveAccdntComponent],
      providers: [
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClaimMngclaimInitactiveAccdntComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
