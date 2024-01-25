import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteViewAutoComponent } from "./quote-mngquote-view-auto.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";

describe("QuoteMngquoteViewAutoComponent", () => {
  let component: QuoteMngquoteViewAutoComponent;
  let fixture: ComponentFixture<QuoteMngquoteViewAutoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteViewAutoComponent],
      providers: [QuoteServiceService],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteViewAutoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
