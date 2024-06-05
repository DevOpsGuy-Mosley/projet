import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewlifebenfAddpopupComponent } from "./policy-mngpolicy-viewlifebenf-addpopup.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { DatePipe } from "@angular/common";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { it } from "@faker-js/faker";

describe("PolicyMngpolicyViewlifebenfAddpopupComponent", () => {
  let component: PolicyMngpolicyViewlifebenfAddpopupComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewlifebenfAddpopupComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewlifebenfAddpopupComponent],
      providers: [
        DatePipe,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      PolicyMngpolicyViewlifebenfAddpopupComponent,
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
