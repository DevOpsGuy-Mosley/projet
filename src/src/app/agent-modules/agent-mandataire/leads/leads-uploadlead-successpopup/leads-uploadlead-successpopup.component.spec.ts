import { ComponentFixture, TestBed } from "@angular/core/testing";

import { LeadsUploadleadSuccesspopupComponent } from "./leads-uploadlead-successpopup.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { LeadsserviceService } from "&app/agent-modules/services/leadsservice.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

describe("LeadsUploadleadSuccesspopupComponent", () => {
  let component: LeadsUploadleadSuccesspopupComponent;
  let fixture: ComponentFixture<LeadsUploadleadSuccesspopupComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LeadsUploadleadSuccesspopupComponent],
      providers: [
        LeadsserviceService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LeadsUploadleadSuccesspopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
