import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteAutoStepperComponent } from "./quote-getquote-auto-stepper.component";
import { CustomerShareService, SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { TranslationService } from "&app/@core/utils";

describe("QuoteGetquoteAutoStepperComponent", () => {
  let component: QuoteGetquoteAutoStepperComponent;
  let fixture: ComponentFixture<QuoteGetquoteAutoStepperComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteAutoStepperComponent],
      providers: [
        CustomerShareService,
        { provide: TranslationService, useValue: {} },
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
      teardown: { destroyAfterEach: false },
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteAutoStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
