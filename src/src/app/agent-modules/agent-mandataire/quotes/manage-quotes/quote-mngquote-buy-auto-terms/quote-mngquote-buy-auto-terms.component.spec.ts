import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyAutoTermsComponent } from "./quote-mngquote-buy-auto-terms.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

describe("QuoteMngquoteBuyAutoTermsComponent", () => {
  let component: QuoteMngquoteBuyAutoTermsComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyAutoTermsComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyAutoTermsComponent],
      providers: [
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyAutoTermsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
