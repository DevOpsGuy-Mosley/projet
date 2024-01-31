import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyMedicdtlsComponent } from "./quote-mngquote-buy-medicdtls.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";

describe("QuoteMngquoteBuyMedicdtlsComponent", () => {
  let component: QuoteMngquoteBuyMedicdtlsComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyMedicdtlsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyMedicdtlsComponent],
      providers: [QuoteBuyServiceService],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyMedicdtlsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
