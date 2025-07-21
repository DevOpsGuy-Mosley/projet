import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AgentLoginActvtacntComponent } from "./agent-login-actvtacnt.component";
import { TranslationService } from "&app/@core/utils";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { AuthService } from "&app/@core/auth/Service/auth.service";
import { MessageService } from "primeng/api";
import { AgentLoginHeaderbarComponent } from "../agent-login-headerbar/agent-login-headerbar.component";

describe("AgentLoginActvtacntComponent", () => {
  let component: AgentLoginActvtacntComponent;
  let fixture: ComponentFixture<AgentLoginActvtacntComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        AgentLoginActvtacntComponent,
        AgentLoginHeaderbarComponent,
      ],
      providers: [
        MessageService,
        { provide: AuthService, useValue: {} },
        TranslationService,
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AgentLoginActvtacntComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
