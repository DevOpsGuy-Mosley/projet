import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteRetraiteStepperComponent } from "./quote-getquote-retraite-stepper.component";
import { CustomerShareService, SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { MessageService } from "primeng/api";

describe("QuoteGetquoteRetraiteStepperComponent", () => {
  let component: QuoteGetquoteRetraiteStepperComponent;
  let fixture: ComponentFixture<QuoteGetquoteRetraiteStepperComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteRetraiteStepperComponent],
      providers: [
        MessageService,
        CustomerShareService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
      teardown: { destroyAfterEach: false },
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteRetraiteStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
