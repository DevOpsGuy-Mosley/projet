import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteSuccesspopupComponent } from "./quote-getquote-successpopup.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { it } from "@faker-js/faker";

describe("QuoteGetquoteSuccesspopupComponent", () => {
  let component: QuoteGetquoteSuccesspopupComponent;
  let fixture: ComponentFixture<QuoteGetquoteSuccesspopupComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteSuccesspopupComponent],
      providers: [
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteSuccesspopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
