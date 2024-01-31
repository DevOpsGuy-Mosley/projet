import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyProtectaContinfoComponent } from "./quote-mngquote-buy-protecta-continfo.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { DatePipe } from "@angular/common";

describe("QuoteMngquoteBuyProtectaContinfoComponent", () => {
  let component: QuoteMngquoteBuyProtectaContinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyProtectaContinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyProtectaContinfoComponent],
      providers: [DatePipe, QuoteServiceService, QuoteBuyServiceService],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      QuoteMngquoteBuyProtectaContinfoComponent,
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
