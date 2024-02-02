import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteSolidasStepperComponent } from "./quote-getquote-solidas-stepper.component";
import { CustomerShareService, SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { LifequotecalcServiceService } from "&app/agent-modules/services/lifequotecalc-service.service";
import { CurrencyPipe, DatePipe } from "@angular/common";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";

describe("QuoteGetquoteSolidasStepperComponent", () => {
  let component: QuoteGetquoteSolidasStepperComponent;
  let fixture: ComponentFixture<QuoteGetquoteSolidasStepperComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteSolidasStepperComponent],
      providers: [
        CurrencyPipe,
        DatePipe,
        LifequotecalcServiceService,
        CustomerShareService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
      teardown: { destroyAfterEach: false },
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteSolidasStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
