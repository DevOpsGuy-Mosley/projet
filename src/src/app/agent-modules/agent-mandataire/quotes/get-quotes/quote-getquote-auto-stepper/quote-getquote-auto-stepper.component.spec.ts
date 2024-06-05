import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteAutoStepperComponent } from "./quote-getquote-auto-stepper.component";
import { CustomerShareService } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { MatDialog, MatDialogModule } from "@angular/material/dialog";
import { it } from "@faker-js/faker";

describe("QuoteGetquoteAutoStepperComponent", () => {
  let component: QuoteGetquoteAutoStepperComponent;
  let fixture: ComponentFixture<QuoteGetquoteAutoStepperComponent>;
  const matDialogSpy = jasmine.createSpyObj("MatDialog", ["open"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteAutoStepperComponent],
      providers: [
        CustomerShareService,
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
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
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
