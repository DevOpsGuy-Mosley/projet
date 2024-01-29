import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteEtudesSubscriptionComponent } from "./quote-getquote-etudes-subscription.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LifequotecalcServiceService } from "&app/agent-modules/services/lifequotecalc-service.service";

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
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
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
