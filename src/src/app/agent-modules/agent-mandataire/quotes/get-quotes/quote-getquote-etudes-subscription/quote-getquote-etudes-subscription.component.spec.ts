import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteEtudesSubscriptionComponent } from "./quote-getquote-etudes-subscription.component";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LifequotecalcServiceService } from "&app/agent-modules/services/lifequotecalc-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { CurrencyPipe, DatePipe } from "@angular/common";
import { DateAdapter } from "@angular/material/core";
import { MatDialogModule } from "@angular/material/dialog";
import { it } from "@faker-js/faker";

describe("QuoteGetquoteEtudesSubscriptionComponent", () => {
  let component: QuoteGetquoteEtudesSubscriptionComponent;
  let fixture: ComponentFixture<QuoteGetquoteEtudesSubscriptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteEtudesSubscriptionComponent],
      providers: [
        CustomerServiceService,
        LifequotecalcServiceService,
        ValidateDateOfBirthService,
        FormateNumbeService,
        CurrencyPipe,
        DatePipe,
        DateAdapter,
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
    fixture = TestBed.createComponent(QuoteGetquoteEtudesSubscriptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
