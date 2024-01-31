import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyApaPrsnlinfoComponent } from "./quote-mngquote-buy-apa-prsnlinfo.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { DatePipe } from "@angular/common";

describe("QuoteMngquoteBuyApaPrsnlinfoComponent", () => {
  let component: QuoteMngquoteBuyApaPrsnlinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyApaPrsnlinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyApaPrsnlinfoComponent],
      providers: [DatePipe],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyApaPrsnlinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
