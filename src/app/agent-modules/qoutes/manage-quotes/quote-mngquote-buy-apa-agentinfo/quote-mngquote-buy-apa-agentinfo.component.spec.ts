import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyApaAgentinfoComponent } from "./quote-mngquote-buy-apa-agentinfo.component";
import { UserService } from "&app/@core/services/user-service";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";

describe("QuoteMngquoteBuyApaAgentinfoComponent", () => {
  let component: QuoteMngquoteBuyApaAgentinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyApaAgentinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyApaAgentinfoComponent],
      providers: [UserService],
      imports: [
        HttpClientTestingModule,
        NoopAnimationsModule,
        ...TRANSLATE_MODULES,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyApaAgentinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
