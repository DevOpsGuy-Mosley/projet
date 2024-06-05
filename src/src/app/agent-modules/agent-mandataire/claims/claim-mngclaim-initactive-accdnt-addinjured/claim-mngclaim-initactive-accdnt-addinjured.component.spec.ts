import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ClaimMngclaimInitactiveAccdntAddinjuredComponent } from "./claim-mngclaim-initactive-accdnt-addinjured.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { it } from "@faker-js/faker";

describe("ClaimMngclaimInitactiveAccdntAddinjuredComponent", () => {
  let component: ClaimMngclaimInitactiveAccdntAddinjuredComponent;
  let fixture: ComponentFixture<ClaimMngclaimInitactiveAccdntAddinjuredComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ClaimMngclaimInitactiveAccdntAddinjuredComponent],
      providers: [
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      ClaimMngclaimInitactiveAccdntAddinjuredComponent,
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
