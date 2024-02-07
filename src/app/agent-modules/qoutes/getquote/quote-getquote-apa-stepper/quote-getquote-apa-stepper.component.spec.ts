import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteApaStepperComponent } from "./quote-getquote-apa-stepper.component";
import { UserService } from "&app/@core/services/user-service";
import { CustomerShareService, SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialog,
} from "@angular/material/dialog";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";

describe("QuoteGetquoteApaStepperComponent", () => {
  let component: QuoteGetquoteApaStepperComponent;
  let fixture: ComponentFixture<QuoteGetquoteApaStepperComponent>;
  const matDialogSpy = jasmine.createSpyObj("MatDialog", ["open"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteApaStepperComponent],
      providers: [
        UserService,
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
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteApaStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
