import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyProtectaMedicdtlsComponent } from "./quote-mngquote-buy-protecta-medicdtls.component";
import { SharedTestingModules } from "&app/@shares";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("QuoteMngquoteBuyProtectaMedicdtlsComponent", () => {
  let component: QuoteMngquoteBuyProtectaMedicdtlsComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyProtectaMedicdtlsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyProtectaMedicdtlsComponent],
      providers: [QuoteBuyServiceService],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      QuoteMngquoteBuyProtectaMedicdtlsComponent,
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
