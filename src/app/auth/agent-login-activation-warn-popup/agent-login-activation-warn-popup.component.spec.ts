import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AgentLoginActivationWarnPopupComponent } from "./agent-login-activation-warn-popup.component";

describe("AgentLoginActivationWarnPopupComponent", () => {
  let component: AgentLoginActivationWarnPopupComponent;
  let fixture: ComponentFixture<AgentLoginActivationWarnPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AgentLoginActivationWarnPopupComponent],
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
