import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewvhclModifyComponent } from "./policy-mngpolicy-viewvhcl-modify.component";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { SharedTestingModules } from "&app/@shares";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { it } from "@faker-js/faker";
const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

describe("PolicyMngpolicyViewvhclModifyComponent", () => {
  let component: PolicyMngpolicyViewvhclModifyComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewvhclModifyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewvhclModifyComponent],
      providers: [
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewvhclModifyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
