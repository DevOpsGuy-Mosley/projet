import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AgentLoginHeaderbarComponent } from "./agent-login-headerbar.component";

describe("AgentLoginHeaderbarComponent", () => {
  let component: AgentLoginHeaderbarComponent;
  let fixture: ComponentFixture<AgentLoginHeaderbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AgentLoginHeaderbarComponent],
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
