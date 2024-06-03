import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyBenfdtlsAddpopupComponent } from "./quote-mngquote-buy-benfdtls-addpopup.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { DatePipe } from "@angular/common";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

describe("QuoteMngquoteBuyBenfdtlsAddpopupComponent", () => {
  let component: QuoteMngquoteBuyBenfdtlsAddpopupComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyBenfdtlsAddpopupComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyBenfdtlsAddpopupComponent],
      providers: [
        DatePipe,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      QuoteMngquoteBuyBenfdtlsAddpopupComponent,
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
