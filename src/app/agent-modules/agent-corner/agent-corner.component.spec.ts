import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AgentCornerComponent } from "./agent-corner.component";

describe("AgentCornerComponent", () => {
  let component: AgentCornerComponent;
  let fixture: ComponentFixture<AgentCornerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AgentCornerComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AgentCornerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
