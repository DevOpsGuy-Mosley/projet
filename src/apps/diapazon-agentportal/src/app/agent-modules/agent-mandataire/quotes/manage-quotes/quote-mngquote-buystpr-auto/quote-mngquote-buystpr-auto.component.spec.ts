import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuystprAutoComponent } from "./quote-mngquote-buystpr-auto.component";
import { UserService } from "&app/@core/services/user-service";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { DatePipe } from "@angular/common";

describe("QuoteMngquoteBuystprAutoComponent", () => {
  let component: QuoteMngquoteBuystprAutoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuystprAutoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuystprAutoComponent],
      providers: [DatePipe, UserService, QuoteServiceService],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuystprAutoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
