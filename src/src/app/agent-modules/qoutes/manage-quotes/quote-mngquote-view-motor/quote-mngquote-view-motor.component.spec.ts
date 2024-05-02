import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteViewMotorComponent } from "./quote-mngquote-view-motor.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { CurrencyPipe } from "@angular/common";

describe("QuoteMngquoteViewMotorComponent", () => {
  let component: QuoteMngquoteViewMotorComponent;
  let fixture: ComponentFixture<QuoteMngquoteViewMotorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteViewMotorComponent],
      providers: [QuoteServiceService, CurrencyPipe],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteViewMotorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create fffff", () => {
    expect(component).toBeTruthy();
  });
});
