import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteEtudesViewquoteComponent } from "./quote-getquote-etudes-viewquote.component";
import { CustomerShareService, SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { LifequotecalcServiceService } from "&app/agent-modules/services/lifequotecalc-service.service";
import { DatePipe, CurrencyPipe } from "@angular/common";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";

describe("QuoteGetquoteEtudesViewquoteComponent", () => {
  let component: QuoteGetquoteEtudesViewquoteComponent;
  let fixture: ComponentFixture<QuoteGetquoteEtudesViewquoteComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteEtudesViewquoteComponent],
      providers: [
        DatePipe,
        LifequotecalcServiceService,
        CurrencyPipe,
        CustomerShareService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteEtudesViewquoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
