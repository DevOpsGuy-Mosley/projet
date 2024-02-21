import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AgentLoginComponent } from "./agent-login.component";
import { TranslationService } from "&app/@core/utils";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { AuthService } from "&app/Service/auth.service";
import { MessageService } from "primeng/api";
import { AgentLoginHeaderbarComponent } from "../agent-login-headerbar/agent-login-headerbar.component";

describe("AgentLoginComponent", () => {
  let component: AgentLoginComponent;
  let fixture: ComponentFixture<AgentLoginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AgentLoginComponent, AgentLoginHeaderbarComponent],
      providers: [
        { provide: AuthService, useValue: {} },
        MessageService,
        TranslationService,
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AgentLoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
