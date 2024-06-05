import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PunctalpaySummaryValidationComponent } from "./punctalpay-summary-validation.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { it } from "@faker-js/faker";

describe("PunctalpaySummaryValidationComponent", () => {
  let component: PunctalpaySummaryValidationComponent;
  let fixture: ComponentFixture<PunctalpaySummaryValidationComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PunctalpaySummaryValidationComponent],
      providers: [
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PunctalpaySummaryValidationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
