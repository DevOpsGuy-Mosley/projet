import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AgentLoginActivationWarnPopupComponent } from "./agent-login-activation-warn-popup.component";
import { TranslationService } from "&app/@core/utils";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("AgentLoginActivationWarnPopupComponent", () => {
  let component: AgentLoginActivationWarnPopupComponent;
  let fixture: ComponentFixture<AgentLoginActivationWarnPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AgentLoginActivationWarnPopupComponent],
      providers: [TranslationService],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AgentLoginActivationWarnPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
