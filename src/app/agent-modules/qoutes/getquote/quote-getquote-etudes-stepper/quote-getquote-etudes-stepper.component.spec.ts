import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteEtudesStepperComponent } from "./quote-getquote-etudes-stepper.component";
import { CustomerShareService, SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { TranslationService } from "&app/@core/utils";

describe("QuoteGetquoteEtudesStepperComponent", () => {
  let component: QuoteGetquoteEtudesStepperComponent;
  let fixture: ComponentFixture<QuoteGetquoteEtudesStepperComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteEtudesStepperComponent],
      providers: [
        CustomerShareService,
        TranslationService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
      teardown: { destroyAfterEach: false },
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteEtudesStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
