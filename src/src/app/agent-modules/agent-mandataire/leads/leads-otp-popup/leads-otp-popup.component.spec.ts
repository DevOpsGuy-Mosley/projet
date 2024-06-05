import { ComponentFixture, TestBed } from "@angular/core/testing";

import { LeadsOtpPopupComponent } from "./leads-otp-popup.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LeadsserviceService } from "&app/agent-modules/services/leadsservice.service";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { it } from "@faker-js/faker";

describe("LeadsOtpPopupComponent", () => {
  let component: LeadsOtpPopupComponent;
  let fixture: ComponentFixture<LeadsOtpPopupComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LeadsOtpPopupComponent],
      providers: [
        CustomerServiceService,
        LeadsserviceService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LeadsOtpPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
