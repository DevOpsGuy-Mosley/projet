import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteEtudesStepperComponent } from "./quote-getquote-etudes-stepper.component";
import { CustomerShareService, SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialog,
} from "@angular/material/dialog";
import { TranslationService } from "&app/@core/utils";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";

describe("QuoteGetquoteEtudesStepperComponent", () => {
  let component: QuoteGetquoteEtudesStepperComponent;
  let fixture: ComponentFixture<QuoteGetquoteEtudesStepperComponent>;
  const matDialogSpy = jasmine.createSpyObj("MatDialog", ["open"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteEtudesStepperComponent],
      providers: [
        CustomerShareService,
        TranslationService,
        { provide: MatDialog, useValue: matDialogSpy },
      ],
      imports: [
        MatDialogModule,
        HttpClientTestingModule,
        NoopAnimationsModule,
        FormsModule,
        ReactiveFormsModule,
        ...TRANSLATE_MODULES,
      ],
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
