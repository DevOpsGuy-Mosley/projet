import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteApaStepperComponent } from "./quote-getquote-apa-stepper.component";
import { UserService } from "&app/@core/services/user-service";
import { CustomerShareService, SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";

describe("QuoteGetquoteApaStepperComponent", () => {
  let component: QuoteGetquoteApaStepperComponent;
  let fixture: ComponentFixture<QuoteGetquoteApaStepperComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteApaStepperComponent],
      providers: [
        UserService,
        CustomerShareService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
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
