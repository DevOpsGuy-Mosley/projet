import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuystprApaComponent } from "./quote-mngquote-buystpr-apa.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { CurrencyPipe } from "@angular/common";
import { MessageService } from "primeng/api";

describe("QuoteMngquoteBuystprApaComponent", () => {
  let component: QuoteMngquoteBuystprApaComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuystprApaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuystprApaComponent],
      providers: [MessageService, CurrencyPipe],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuystprApaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
