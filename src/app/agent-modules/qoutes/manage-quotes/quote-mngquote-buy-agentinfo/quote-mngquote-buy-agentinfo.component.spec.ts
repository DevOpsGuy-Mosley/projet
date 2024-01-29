import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyAgentinfoComponent } from "./quote-mngquote-buy-agentinfo.component";
import { UserService } from "&app/@core/services/user-service";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("QuoteMngquoteBuyAgentinfoComponent", () => {
  let component: QuoteMngquoteBuyAgentinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyAgentinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyAgentinfoComponent],
      providers: [UserService],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyAgentinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
