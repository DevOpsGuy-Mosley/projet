import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyContinfoComponent } from "./quote-mngquote-buy-continfo.component";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { CurrencyPipe } from "@angular/common";

describe("QuoteMngquoteBuyContinfoComponent", () => {
  let component: QuoteMngquoteBuyContinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyContinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyContinfoComponent],
      providers: [QuoteBuyServiceService, CurrencyPipe],
      imports: [
        HttpClientTestingModule,
        NoopAnimationsModule,
        ...TRANSLATE_MODULES,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyContinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
