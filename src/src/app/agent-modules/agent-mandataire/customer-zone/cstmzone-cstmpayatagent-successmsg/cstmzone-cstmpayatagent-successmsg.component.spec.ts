import { ComponentFixture, TestBed } from "@angular/core/testing";

import { CstmzoneCstmpayatagentSuccessmsgComponent } from "./cstmzone-cstmpayatagent-successmsg.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { it } from "@faker-js/faker";

describe("CstmzoneCstmpayatagentSuccessmsgComponent", () => {
  let component: CstmzoneCstmpayatagentSuccessmsgComponent;
  let fixture: ComponentFixture<CstmzoneCstmpayatagentSuccessmsgComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CstmzoneCstmpayatagentSuccessmsgComponent],
      providers: [
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      CstmzoneCstmpayatagentSuccessmsgComponent,
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
