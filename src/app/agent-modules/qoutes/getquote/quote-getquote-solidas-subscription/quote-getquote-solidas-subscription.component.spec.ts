import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteSolidasSubscriptionComponent } from "./quote-getquote-solidas-subscription.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LifequotecalcServiceService } from "&app/agent-modules/services/lifequotecalc-service.service";
import { DatePipe, CurrencyPipe } from "@angular/common";
import { NO_ERRORS_SCHEMA } from "@angular/core";

describe("QuoteGetquoteSolidasSubscriptionComponent", () => {
  let component: QuoteGetquoteSolidasSubscriptionComponent;
  let fixture: ComponentFixture<QuoteGetquoteSolidasSubscriptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteSolidasSubscriptionComponent],
      providers: [
        CustomerServiceService,
        LifequotecalcServiceService,
        DatePipe,
        CurrencyPipe,
        ValidateDateOfBirthService,
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      QuoteGetquoteSolidasSubscriptionComponent,
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
