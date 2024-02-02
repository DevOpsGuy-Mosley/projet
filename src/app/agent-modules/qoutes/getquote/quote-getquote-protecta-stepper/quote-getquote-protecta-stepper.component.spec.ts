import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteProtectaStepperComponent } from "./quote-getquote-protecta-stepper.component";
import { CustomerShareService, SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { LifequotecalcprotServiceService } from "&app/agent-modules/services/lifequotecalcprot-service.service";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { TranslationService } from "&app/@core/utils";

describe("QuoteGetquoteProtectaStepperComponent", () => {
  let component: QuoteGetquoteProtectaStepperComponent;
  let fixture: ComponentFixture<QuoteGetquoteProtectaStepperComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteProtectaStepperComponent],
      providers: [
        LifequotecalcprotServiceService,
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
    fixture = TestBed.createComponent(QuoteGetquoteProtectaStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
