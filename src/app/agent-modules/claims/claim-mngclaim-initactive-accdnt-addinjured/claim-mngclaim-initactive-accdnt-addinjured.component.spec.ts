import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ClaimMngclaimInitactiveAccdntAddinjuredComponent } from "./claim-mngclaim-initactive-accdnt-addinjured.component";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { SharedTestingModules } from "&app/@shares";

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
      imports: [SharedTestingModules],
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
