import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyContinfoComponent } from "./quote-mngquote-buy-continfo.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";

describe("QuoteMngquoteBuyContinfoComponent", () => {
  let component: QuoteMngquoteBuyContinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyContinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyContinfoComponent],
      providers: [QuoteBuyServiceService],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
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
