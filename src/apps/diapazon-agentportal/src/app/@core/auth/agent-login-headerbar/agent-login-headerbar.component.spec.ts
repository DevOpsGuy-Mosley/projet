import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AgentLoginHeaderbarComponent } from "./agent-login-headerbar.component";
import { TranslationService } from "&app/@core/utils";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { NavbarServiceService } from "&app/agent-modules/services/navbar-service.service";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { BreakpointObserver } from "@angular/cdk/layout";

describe("AgentLoginHeaderbarComponent", () => {
  let component: AgentLoginHeaderbarComponent;
  let fixture: ComponentFixture<AgentLoginHeaderbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AgentLoginHeaderbarComponent],
      providers: [
        NavbarServiceService,
        BreakpointObserver,
        BasicLoaderService,
        TranslationService,
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AgentLoginHeaderbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
