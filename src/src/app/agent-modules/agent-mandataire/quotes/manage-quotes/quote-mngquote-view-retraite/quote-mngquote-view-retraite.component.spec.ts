import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteViewRetraiteComponent } from "./quote-mngquote-view-retraite.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { DatePipe, CurrencyPipe } from "@angular/common";

describe("QuoteMngquoteViewRetraiteComponent", () => {
  let component: QuoteMngquoteViewRetraiteComponent;
  let fixture: ComponentFixture<QuoteMngquoteViewRetraiteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteViewRetraiteComponent],
      providers: [DatePipe, QuoteServiceService, CurrencyPipe],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteViewRetraiteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
