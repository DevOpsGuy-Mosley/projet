import { ComponentFixture, TestBed } from "@angular/core/testing";

import { CstmzoneCstmqueriesCrtqueryComponent } from "./cstmzone-cstmqueries-crtquery.component";
import { UserService } from "&app/@core/services/user-service";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QueryServiceService } from "&app/agent-modules/services/query-service.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { MessageService } from "primeng/api";

describe("CstmzoneCstmqueriesCrtqueryComponent", () => {
  let component: CstmzoneCstmqueriesCrtqueryComponent;
  let fixture: ComponentFixture<CstmzoneCstmqueriesCrtqueryComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CstmzoneCstmqueriesCrtqueryComponent],
      providers: [
        QueryServiceService,
        MessageService,
        UserService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CstmzoneCstmqueriesCrtqueryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
