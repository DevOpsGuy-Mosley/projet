import { ComponentFixture, TestBed } from "@angular/core/testing";

import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { DatePipe } from "@angular/common";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { MatDialogModule } from "@angular/material/dialog";
import { QuoteMngquoteBuyProtectaContinfoComponent } from "&app/agent-modules/agent-mandataire/quotes/manage-quotes/quote-mngquote-buy-protecta-continfo/quote-mngquote-buy-protecta-continfo.component";

describe("QuoteMngquoteBuyProtectaContinfoComponent", () => {
  let component: QuoteMngquoteBuyProtectaContinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyProtectaContinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyProtectaContinfoComponent],
      providers: [DatePipe, QuoteServiceService, QuoteBuyServiceService],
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
      QuoteMngquoteBuyProtectaContinfoComponent,
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
