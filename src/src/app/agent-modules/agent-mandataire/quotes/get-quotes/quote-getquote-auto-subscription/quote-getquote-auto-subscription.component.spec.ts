import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteAutoSubscriptionComponent } from "./quote-getquote-auto-subscription.component";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { NonlifeQuoteCalcAutoService } from "&app/agent-modules/services/nonlife-quote-calc-auto.service";
import { CurrencyPipe, DatePipe } from "@angular/common";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { DateAdapter } from "@angular/material/core";
import { MatDialogModule } from "@angular/material/dialog";
import { it } from "@faker-js/faker";

describe("QuoteGetquoteAutoSubscriptionComponent", () => {
  let component: QuoteGetquoteAutoSubscriptionComponent;
  let fixture: ComponentFixture<QuoteGetquoteAutoSubscriptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteAutoSubscriptionComponent],
      providers: [
        CurrencyPipe,
        DatePipe,
        DateAdapter,
        NonlifeQuoteCalcAutoService,
      ],
      imports: [
        MatDialogModule,
        HttpClientTestingModule,
        NoopAnimationsModule,
        ...TRANSLATE_MODULES,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteAutoSubscriptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
