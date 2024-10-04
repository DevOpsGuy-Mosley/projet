import { ComponentFixture, TestBed } from "@angular/core/testing";

import { MrhSimulationViewsComponent } from "./mrh-simulation-views.component";

describe("MrhSimulationViewsComponent", () => {
  let component: MrhSimulationViewsComponent;
  let fixture: ComponentFixture<MrhSimulationViewsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MrhSimulationViewsComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MrhSimulationViewsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
