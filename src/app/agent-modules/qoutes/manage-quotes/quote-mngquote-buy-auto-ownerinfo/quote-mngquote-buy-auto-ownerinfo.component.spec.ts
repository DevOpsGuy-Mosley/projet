import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyAutoOwnerinfoComponent } from "./quote-mngquote-buy-auto-ownerinfo.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { NO_ERRORS_SCHEMA } from "@angular/core";

describe("QuoteMngquoteBuyAutoOwnerinfoComponent", () => {
  let component: QuoteMngquoteBuyAutoOwnerinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyAutoOwnerinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyAutoOwnerinfoComponent],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyAutoOwnerinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
