import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewprotectaBenfComponent } from "./policy-mngpolicy-viewprotecta-benf.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { it } from "@faker-js/faker";

describe("PolicyMngpolicyViewprotectaBenfComponent", () => {
  let component: PolicyMngpolicyViewprotectaBenfComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewprotectaBenfComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewprotectaBenfComponent],
      providers: [
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewprotectaBenfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
