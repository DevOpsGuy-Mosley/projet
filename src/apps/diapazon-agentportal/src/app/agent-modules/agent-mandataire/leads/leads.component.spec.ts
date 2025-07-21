import { ComponentFixture, TestBed } from "@angular/core/testing";
import { LeadsComponent } from "./leads.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { UserService } from "&app/@core/services/user-service";
import { TranslationService } from "&app/@core/utils";
import { MessageService } from "primeng/api";
import { LeadsserviceService } from "&app/agent-modules/services/leadsservice.service";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";

describe("LeadsComponent", () => {
  let component: LeadsComponent;
  let fixture: ComponentFixture<LeadsComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LeadsComponent],
      providers: [
        LeadsserviceService,
        MessageService,
        TranslationService,
        UserService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LeadsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
