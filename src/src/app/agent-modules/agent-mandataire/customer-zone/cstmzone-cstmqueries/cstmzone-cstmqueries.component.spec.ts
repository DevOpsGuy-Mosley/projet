import { ComponentFixture, TestBed } from "@angular/core/testing";

import { CstmzoneCstmqueriesComponent } from "./cstmzone-cstmqueries.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { InfoserviceServiceService } from "&app/agent-modules/services/infoservice-service.service";
import { QueryServiceService } from "&app/agent-modules/services/query-service.service";
import { DatePipe } from "@angular/common";
import { MessageService } from "primeng/api";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { it } from "@faker-js/faker";

const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

describe("CstmzoneCstmqueriesComponent", () => {
  let component: CstmzoneCstmqueriesComponent;
  let fixture: ComponentFixture<CstmzoneCstmqueriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CstmzoneCstmqueriesComponent],
      providers: [
        DatePipe,
        InfoserviceServiceService,
        MessageService,
        QueryServiceService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CstmzoneCstmqueriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
