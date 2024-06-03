import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ClaimMngclaimIntApaComponent } from "./claim-mngclaim-int-apa.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
<<<<<<< HEAD:src/src/app/agent-modules/agent-mandataire/claims/claim-mngclaim-int-apa/claim-mngclaim-int-apa.component.spec.ts
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { InfoserviceServiceService } from "../../../services/infoservice-service.service";
=======
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { InfoserviceServiceService } from "../services/infoservice-service.service";
>>>>>>> a1d6890c (refactor(update-to-15): updated angular 14 to 15):src/src/app/agent-modules/claim-mngclaim-int-apa/claim-mngclaim-int-apa.component.spec.ts
import { MessageService } from "primeng/api";
import { MessagesModule } from "primeng/messages";

describe("ClaimMngclaimIntApaComponent", () => {
  let component: ClaimMngclaimIntApaComponent;
  let fixture: ComponentFixture<ClaimMngclaimIntApaComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ClaimMngclaimIntApaComponent],
      providers: [
        InfoserviceServiceService,
        MessageService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, MessagesModule, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClaimMngclaimIntApaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
