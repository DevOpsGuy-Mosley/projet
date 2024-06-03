import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteApaStepperComponent } from "./quote-getquote-apa-stepper.component";
import { UserService } from "&app/@core/services/user-service";
import { CustomerShareService } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { MatLegacyDialogModule as MatDialogModule, MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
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

  it("should create xxxxxx", () => {
    expect(component).toBeTruthy();
  });
});
