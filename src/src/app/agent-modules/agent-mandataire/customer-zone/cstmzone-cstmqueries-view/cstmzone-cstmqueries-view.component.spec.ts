import { ComponentFixture, TestBed } from "@angular/core/testing";

import { CstmzoneCstmqueriesViewComponent } from "./cstmzone-cstmqueries-view.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QueryServiceService } from "&app/agent-modules/services/query-service.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

describe("CstmzoneCstmqueriesViewComponent", () => {
  let component: CstmzoneCstmqueriesViewComponent;
  let fixture: ComponentFixture<CstmzoneCstmqueriesViewComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CstmzoneCstmqueriesViewComponent],
      providers: [
        QueryServiceService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CstmzoneCstmqueriesViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
