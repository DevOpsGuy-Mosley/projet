import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteViewSolidasComponent } from "./quote-mngquote-view-solidas.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";

describe("QuoteMngquoteViewSolidasComponent", () => {
  let component: QuoteMngquoteViewSolidasComponent;
  let fixture: ComponentFixture<QuoteMngquoteViewSolidasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteViewSolidasComponent],
      providers: [QuoteServiceService],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteViewSolidasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
