import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteProtectaViewquoteComponent } from "./quote-getquote-protecta-viewquote.component";
import { CustomerShareService, SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { LifequotecalcprotServiceService } from "&app/agent-modules/services/lifequotecalcprot-service.service";
import { CurrencyPipe } from "@angular/common";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";

describe("QuoteGetquoteProtectaViewquoteComponent", () => {
  let component: QuoteGetquoteProtectaViewquoteComponent;
  let fixture: ComponentFixture<QuoteGetquoteProtectaViewquoteComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteProtectaViewquoteComponent],
      providers: [
        LifequotecalcprotServiceService,
        CurrencyPipe,
        CustomerShareService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteProtectaViewquoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
