import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteRetraiteViewquoteComponent } from "./quote-getquote-retraite-viewquote.component";
import { CustomerShareService, SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { LifequotecalcServiceService } from "&app/agent-modules/services/lifequotecalc-service.service";
import { DatePipe, CurrencyPipe } from "@angular/common";
import { MessageService } from "primeng/api";

describe("QuoteGetquoteRetraiteViewquoteComponent", () => {
  let component: QuoteGetquoteRetraiteViewquoteComponent;
  let fixture: ComponentFixture<QuoteGetquoteRetraiteViewquoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteRetraiteViewquoteComponent],
      providers: [
        DatePipe,
        LifequotecalcServiceService,
        CurrencyPipe,
        CustomerShareService,
        MessageService,
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteRetraiteViewquoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
