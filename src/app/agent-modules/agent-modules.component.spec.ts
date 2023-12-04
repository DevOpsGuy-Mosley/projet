import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AgentModulesComponent } from "./agent-modules.component";

describe("AgentModulesComponent", () => {
  let component: AgentModulesComponent;
  let fixture: ComponentFixture<AgentModulesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AgentModulesComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AgentModulesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
