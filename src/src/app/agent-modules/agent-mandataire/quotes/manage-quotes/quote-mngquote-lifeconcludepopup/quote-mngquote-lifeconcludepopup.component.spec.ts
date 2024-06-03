import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteLifeconcludepopupComponent } from "./quote-mngquote-lifeconcludepopup.component";
import { MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA, MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";

describe("QuoteMngquoteLifeconcludepopupComponent", () => {
  let component: QuoteMngquoteLifeconcludepopupComponent;
  let fixture: ComponentFixture<QuoteMngquoteLifeconcludepopupComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteLifeconcludepopupComponent],
      providers: [
        QuoteBuyServiceService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteLifeconcludepopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
