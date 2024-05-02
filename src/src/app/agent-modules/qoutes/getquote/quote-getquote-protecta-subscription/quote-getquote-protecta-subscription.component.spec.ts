import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteProtectaSubscriptionComponent } from "./quote-getquote-protecta-subscription.component";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LifequotecalcprotServiceService } from "&app/agent-modules/services/lifequotecalcprot-service.service";
import { DatePipe } from "@angular/common";
import { MatDialogModule } from "@angular/material/dialog";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { DateAdapter } from "@angular/material/core";

describe("QuoteGetquoteProtectaSubscriptionComponent", () => {
  let component: QuoteGetquoteProtectaSubscriptionComponent;
  let fixture: ComponentFixture<QuoteGetquoteProtectaSubscriptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteProtectaSubscriptionComponent],
      providers: [
        CustomerServiceService,
        LifequotecalcprotServiceService,
        DatePipe,
        DateAdapter,
        ValidateDateOfBirthService,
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
