import { ComponentFixture, TestBed } from "@angular/core/testing";

import { CstmzoneCstmpayatagentComponent } from "./cstmzone-cstmpayatagent.component";
import { UserService } from "&app/@core/services/user-service";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { SubscriptionServiceService } from "&app/agent-modules/services/subscription-service.service";
import { DatePipe } from "@angular/common";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { MessageService } from "primeng/api";

describe("CstmzoneCstmpayatagentComponent", () => {
  let component: CstmzoneCstmpayatagentComponent;
  let fixture: ComponentFixture<CstmzoneCstmpayatagentComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CstmzoneCstmpayatagentComponent],
      providers: [
        SubscriptionServiceService,
        MessageService,
        DatePipe,
        UserService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CstmzoneCstmpayatagentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
