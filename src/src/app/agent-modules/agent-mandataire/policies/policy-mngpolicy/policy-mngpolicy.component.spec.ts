import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyComponent } from "./policy-mngpolicy.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { UserService } from "&app/@core/services/user-service";
import { MessageService } from "primeng/api";

const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

describe("PolicyMngpolicyComponent", () => {
  let component: PolicyMngpolicyComponent;
  let fixture: ComponentFixture<PolicyMngpolicyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyComponent],
      providers: [
        MessageService,
        UserService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
