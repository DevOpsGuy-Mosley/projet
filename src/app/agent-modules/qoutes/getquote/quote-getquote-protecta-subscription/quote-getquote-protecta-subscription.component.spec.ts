import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteProtectaSubscriptionComponent } from "./quote-getquote-protecta-subscription.component";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LifequotecalcprotServiceService } from "&app/agent-modules/services/lifequotecalcprot-service.service";
import { DatePipe } from "@angular/common";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";

describe("QuoteGetquoteProtectaSubscriptionComponent", () => {
  let component: QuoteGetquoteProtectaSubscriptionComponent;
  let fixture: ComponentFixture<QuoteGetquoteProtectaSubscriptionComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteProtectaSubscriptionComponent],
      providers: [
        CustomerServiceService,
        LifequotecalcprotServiceService,
        DatePipe,
        ValidateDateOfBirthService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      QuoteGetquoteProtectaSubscriptionComponent,
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
