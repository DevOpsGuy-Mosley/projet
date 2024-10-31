import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ClaimMngclaimIntApaComponent } from "./claim-mngclaim-int-apa.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

import { MessageService } from "primeng/api";
import { MessagesModule } from "primeng/messages";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { it } from "@faker-js/faker";
import { InfoserviceServiceService } from "&app/agent-modules/services/infoservice-service.service";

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
