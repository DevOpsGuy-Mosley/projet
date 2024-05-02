import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteViewApaComponent } from "./quote-mngquote-view-apa.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { DatePipe, CurrencyPipe } from "@angular/common";

describe("QuoteMngquoteViewApaComponent", () => {
  let component: QuoteMngquoteViewApaComponent;
  let fixture: ComponentFixture<QuoteMngquoteViewApaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteViewApaComponent],
      providers: [DatePipe, QuoteServiceService, CurrencyPipe],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteViewApaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
