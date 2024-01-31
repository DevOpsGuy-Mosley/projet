import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ClaimMngclaimIntApaComponent } from "./claim-mngclaim-int-apa.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { MessageService } from "primeng/api";
import { InfoserviceServiceService } from "../services/infoservice-service.service";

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
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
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
