import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AgentLoginActvtacntComponent } from "./agent-login-actvtacnt.component";

describe("AgentLoginActvtacntComponent", () => {
  let component: AgentLoginActvtacntComponent;
  let fixture: ComponentFixture<AgentLoginActvtacntComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AgentLoginActvtacntComponent],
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
