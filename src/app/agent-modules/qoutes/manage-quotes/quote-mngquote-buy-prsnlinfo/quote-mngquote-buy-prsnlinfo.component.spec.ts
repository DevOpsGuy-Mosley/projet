import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyPrsnlinfoComponent } from "./quote-mngquote-buy-prsnlinfo.component";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("QuoteMngquoteBuyPrsnlinfoComponent", () => {
  let component: QuoteMngquoteBuyPrsnlinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyPrsnlinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyPrsnlinfoComponent],
      providers: [QuoteBuyServiceService],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyPrsnlinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
