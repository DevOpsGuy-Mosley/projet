import { ComponentFixture, TestBed } from "@angular/core/testing";

import { CstmzoneCustomerdtlsViewpopupComponent } from "./cstmzone-customerdtls-viewpopup.component";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { DatePipe } from "@angular/common";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

describe("CstmzoneCustomerdtlsViewpopupComponent", () => {
  let component: CstmzoneCustomerdtlsViewpopupComponent;
  let fixture: ComponentFixture<CstmzoneCustomerdtlsViewpopupComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CstmzoneCustomerdtlsViewpopupComponent],
      providers: [
        CustomerServiceService,
        DatePipe,
        ValidateDateOfBirthService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CstmzoneCustomerdtlsViewpopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
