import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteRetraiteSubscriptionComponent } from "./quote-getquote-retraite-subscription.component";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LifequotecalcServiceService } from "&app/agent-modules/services/lifequotecalc-service.service";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { DatePipe, CurrencyPipe } from "@angular/common";

describe("QuoteGetquoteRetraiteSubscriptionComponent", () => {
  let component: QuoteGetquoteRetraiteSubscriptionComponent;
  let fixture: ComponentFixture<QuoteGetquoteRetraiteSubscriptionComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteRetraiteSubscriptionComponent],
      providers: [
        CustomerServiceService,
        LifequotecalcServiceService,
        ValidateDateOfBirthService,
        DatePipe,
        CurrencyPipe,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      QuoteGetquoteRetraiteSubscriptionComponent,
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
